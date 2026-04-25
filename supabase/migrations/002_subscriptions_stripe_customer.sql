-- Ensure subscriptions table has a stripe_customer_id column.
-- Required by webhook handler so customer.deleted events can cancel
-- subscriptions for the deleted customer without joining through Stripe.

ALTER TABLE public.subscriptions
  ADD COLUMN IF NOT EXISTS stripe_customer_id TEXT;

CREATE INDEX IF NOT EXISTS subscriptions_stripe_customer_id_idx
  ON public.subscriptions (stripe_customer_id);
