import { stripe } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase-server";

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

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        const userId = session.metadata?.supabase_user_id;
        const subscriptionId = session.subscription;
        if (userId && subscriptionId) {
          const subscription = await stripe.subscriptions.retrieve(subscriptionId);
          await supabase.from("subscriptions").upsert({
            user_id: userId,
            product: "clearform",
            tier: "pro",
            status: "active",
            stripe_subscription_id: subscriptionId,
            stripe_price_id: subscription.items.data[0]?.price.id,
            current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
            current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
          }, { onConflict: "user_id,product" });
        }
        break;
      }
      case "customer.subscription.updated": {
        const subscription = event.data.object;
        const { data: existingSub } = await supabase.from("subscriptions").select("*").eq("stripe_subscription_id", subscription.id).single();
        if (existingSub) {
          await supabase.from("subscriptions").update({
            status: subscription.status === "active" ? "active" : subscription.status === "trialing" ? "trialing" : subscription.status === "past_due" ? "past_due" : "canceled",
            cancel_at_period_end: subscription.cancel_at_period_end,
            current_period_start: new Date(subscription.current_period_start * 1000).toISOString(),
            current_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
          }).eq("stripe_subscription_id", subscription.id);
        }
        break;
      }
      case "customer.subscription.deleted": {
        await supabase.from("subscriptions").update({ status: "canceled" }).eq("stripe_subscription_id", event.data.object.id);
        break;
      }
    }
  } catch (err) {
    console.error("Webhook processing error:", err);
  }

  return Response.json({ received: true });
}
