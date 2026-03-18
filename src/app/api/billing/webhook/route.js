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

  const admin = createServiceClient();

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      const userId = session.metadata?.supabase_user_id;
      const subscriptionId = session.subscription;

      if (userId && subscriptionId) {
        const sub = await stripe.subscriptions.retrieve(subscriptionId);

        await admin.from("subscriptions").upsert(
          {
            user_id: userId,
            product: "clearform",
            tier: "pro",
            status: sub.status,
            stripe_subscription_id: subscriptionId,
            stripe_price_id: sub.items.data[0]?.price.id,
            current_period_start: new Date(sub.current_period_start * 1000).toISOString(),
            current_period_end: new Date(sub.current_period_end * 1000).toISOString(),
          },
          { onConflict: "user_id,product" }
        );
      }
      break;
    }

    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const sub = event.data.object;
      const customerId = sub.customer;

      // Find user by Stripe customer ID
      const { data: profile } = await admin
        .from("profiles")
        .select("id")
        .eq("stripe_customer_id", customerId)
        .single();

      if (profile) {
        if (event.type === "customer.subscription.deleted") {
          await admin
            .from("subscriptions")
            .update({ status: "canceled", tier: "free" })
            .eq("user_id", profile.id)
            .eq("product", "clearform");
        } else {
          await admin.from("subscriptions").upsert(
            {
              user_id: profile.id,
              product: "clearform",
              tier: "pro",
              status: sub.status,
              stripe_subscription_id: sub.id,
              stripe_price_id: sub.items.data[0]?.price.id,
              current_period_start: new Date(sub.current_period_start * 1000).toISOString(),
              current_period_end: new Date(sub.current_period_end * 1000).toISOString(),
              cancel_at_period_end: sub.cancel_at_period_end,
            },
            { onConflict: "user_id,product" }
          );
        }
      }
      break;
    }
  }

  return Response.json({ received: true });
}
