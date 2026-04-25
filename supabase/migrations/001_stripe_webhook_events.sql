-- Idempotency table for Stripe webhook events.
-- Stripe retries failed deliveries; without this table a replayed event
-- could re-process payments. We dedupe by event.id.
--
-- Lifecycle:
--   1. Webhook handler inserts (event_id, type, received_at).
--      INSERT ... ON CONFLICT (event_id) DO NOTHING.
--   2. After business logic succeeds, processed_at is set.
--   3. On retry, if processed_at IS NOT NULL the handler returns 200 immediately.
--      If it's NULL (handler crashed mid-processing), the handler reruns the
--      logic. All current handlers are idempotent (upserts / status updates),
--      so re-running is safe.

CREATE TABLE IF NOT EXISTS public.stripe_webhook_events (
  event_id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  received_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  processed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS stripe_webhook_events_received_at_idx
  ON public.stripe_webhook_events (received_at DESC);

-- Optional: only the service role should touch this table.
ALTER TABLE public.stripe_webhook_events ENABLE ROW LEVEL SECURITY;
