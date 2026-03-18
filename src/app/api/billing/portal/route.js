import { createClient } from "@/lib/supabase-server";
import { stripe } from "@/lib/stripe";

export async function POST() {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return Response.json({ error: "Authentication required" }, { status: 401 });

    const { data: profile } = await supabase.from("profiles").select("stripe_customer_id").eq("id", user.id).single();
    if (!profile?.stripe_customer_id) return Response.json({ error: "No billing account found" }, { status: 404 });

    const session = await stripe.billingPortal.sessions.create({
      customer: profile.stripe_customer_id,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/`,
    });

    return Response.json({ url: session.url });
  } catch (err) {
    console.error("Portal error:", err);
    return Response.json({ error: "Failed to create portal session" }, { status: 500 });
  }
}
