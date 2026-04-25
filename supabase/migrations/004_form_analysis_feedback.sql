-- Per-field feedback table.
-- Captures thumbs-up / thumbs-down on individual analysis fields so the
-- prompt and model choice can be tuned. Optional comment field for
-- free-form notes (used sparingly to keep the form lightweight).
--
-- analysis_id references form_analyses(id). If form_analyses uses uuid by
-- default this matches; if not, swap the column type to match your schema.

CREATE TABLE IF NOT EXISTS public.form_analysis_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  analysis_id UUID NOT NULL,
  section_name TEXT,
  field_name TEXT NOT NULL,
  rating TEXT NOT NULL CHECK (rating IN ('up', 'down')),
  comment TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT form_analysis_feedback_unique
    UNIQUE (user_id, analysis_id, field_name)
);

CREATE INDEX IF NOT EXISTS form_analysis_feedback_analysis_idx
  ON public.form_analysis_feedback (analysis_id);

CREATE INDEX IF NOT EXISTS form_analysis_feedback_rating_idx
  ON public.form_analysis_feedback (rating, created_at DESC);

ALTER TABLE public.form_analysis_feedback ENABLE ROW LEVEL SECURITY;

-- Users may insert and read their own feedback. Admin-only writes go via
-- the service role which bypasses RLS.
CREATE POLICY "users insert own feedback"
  ON public.form_analysis_feedback
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "users read own feedback"
  ON public.form_analysis_feedback
  FOR SELECT USING (auth.uid() = user_id);
