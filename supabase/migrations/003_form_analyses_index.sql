-- Make sure form_analyses can be counted quickly per user inside a time window.
-- The /api/analyze rate limiter does:
--   SELECT COUNT(*) FROM form_analyses
--    WHERE user_id = $1 AND created_at >= $2;
-- so we need an index on (user_id, created_at).

ALTER TABLE public.form_analyses
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

CREATE INDEX IF NOT EXISTS form_analyses_user_id_created_at_idx
  ON public.form_analyses (user_id, created_at DESC);
