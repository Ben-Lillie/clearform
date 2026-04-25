import { stripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase-server";

const SUBSCRIPTION_STATUSES = new Set([
  "active",
  "trialing",
  "past_due",
  "canceled",
  "incomplete",
  "incomplete_expired",
  "unpaid",
  "paused",
]);

function mapStripeStatus(status) {
  return SUBSCRIPTION_STATUSES.has(status) ? status : "canceled";
}

function periodTimestamps(subscription) {
  return {
    current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
    current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
  };
}

async function claimEvent(supabase, event) {
  const { data, error } = await supabase
    .from("stripe_webhook_events")
    .upsert(
      { event_id: event.id, type: event.type },
      { onConflict: "event_id", ignoreDuplicates: true }
    )
    .select("event_id")
    .maybeSingle();

  if (error) {
    console.error("Failed to claim webhook event:", error);
    return { firstSeen: false, alreadyProcessed: false };
  }

  if (data) {
    return { firstSeen: true, alreadyProcessed: false };
  }

  const { data: existing } = await supabase
    .from("stripe_webhook_events")
    .select("processed_at")
    .eq("event_id", event.id)
    .maybeSingle();

  return { firstSeen: false, alreadyProcessed: !!existing?.processed_at };
}

async function markProcessed(supabase, eventId) {
  await supabase
    .from("stripe_webhook_events")
    .update({ processed_at: new Date().toISOString() })
    .eq("event_id", eventId);
}

async function handleCheckoutCompleted(supabase, session) {
  const userId = session.metadata?.supabase_user_id;
  const subscriptionId = session.subscription;
  if (!userId || !subscriptionId) return;

  const subscription = await stripe.subscriptions.retrieve(subscriptionId);
  await supabase.from("subscriptions").upsert(
    {
      user_id: userId,
      product: "clearform",
      tier: "pro",
      status: mapStripeStatus(subscription.status),
      stripe_subscription_id: subscriptionId,
      stripe_customer_id: subscription.customer,
      stripe_price_id: subscription.items.data[0]?.price.id,
      ...periodTimestamps(subscription),
    },
    { onConflict: "user_id,product" }
  );
}

async function handleSubscriptionUpdated(supabase, subscription) {
  const { data: existing } = await supabase
    .from("subscriptions")
    .select("user_id")
    .eq("stripe_subscription_id", subscription.id)
    .maybeSingle();

  if (!existing) return;

  await supabase
    .from("subscriptions")
    .update({
      status: mapStripeStatus(subscription.status),
      cancel_at_period_end: subscription.cancel_at_period_end,
      stripe_price_id: subscription.items.data[0]?.price.id,
      ...periodTimestamps(subscription),
    })
    .eq("stripe_subscription_id", subscription.id);
}

async function handleSubscriptionDeleted(supabase, subscription) {
  await supabase
    .from("subscriptions")
    .update({ status: "canceled" })
    .eq("stripe_subscription_id", subscription.id);
}

async function handleInvoicePaymentFailed(supabase, invoice) {
  const subscriptionId = invoice.subscription;
  if (!subscriptionId) return;

  await supabase
    .from("subscriptions")
    .update({ status: "past_due" })
    .eq("stripe_subscription_id", subscriptionId);
}

async function handleTrialWillEnd(_supabase, subscription) {
  console.info("Trial ending soon for subscription:", subscription.id);
}

async function handleCustomerDeleted(supabase, customer) {
  await supabase
    .from("subscriptions")
    .update({ status: "canceled" })
    .eq("stripe_customer_id", customer.id);
}

async function dispatch(supabase, event) {
  switch (event.type) {
    case "checkout.session.completed":
      return handleCheckoutCompleted(supabase, event.data.object);
    case "customer.subscription.updated":
      return handleSubscriptionUpdated(supabase, event.data.object);
    case "customer.subscription.deleted":
      return handleSubscriptionDeleted(supabase, event.data.object);
    case "invoice.payment_failed":
      return handleInvoicePaymentFailed(supabase, event.data.object);
    case "customer.subscription.trial_will_end":
      return handleTrialWillEnd(supabase, event.data.object);
    case "customer.deleted":
      return handleCustomerDeleted(supabase, event.data.object);
    default:
      return undefined;
  }
}

export async function POST(request) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature");

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);
    return Response.json({ error: "Invalid signature" }, { status: 400 });
  }

  const supabase = createServiceClient();
  const { alreadyProcessed } = await claimEvent(supabase, event);
  if (alreadyProcessed) {
    return Response.json({ received: true, deduped: true });
  }

  try {
    await dispatch(supabase, event);
    await markProcessed(supabase, event.id);
  } catch (err) {
    console.error(`Webhook processing error for ${event.type} (${event.id}):`, err);
    return Response.json({ error: "Processing failed" }, { status: 500 });
  }

  return Response.json({ received: true });
}
