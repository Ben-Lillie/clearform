const HOURLY_LIMIT = Number(process.env.ANALYZE_HOURLY_LIMIT) || 30;
const WINDOW_SECONDS = 60 * 60;

/**
 * @typedef {Object} RateLimitResult
 * @property {boolean} allowed
 * @property {number} limit
 * @property {number} remaining
 * @property {number} retryAfter Seconds until the oldest counted call ages out.
 */

/**
 * Counts the user's recent successful analyses and decides whether to allow
 * another one. Backed by the existing form_analyses table — no extra store.
 *
 * Fails open: a database error returns `allowed: true`. The endpoint should
 * not block on infrastructure issues; abuse will surface elsewhere
 * (Stripe charges, Gemini quota) and is preferable to a hard outage.
 *
 * @param {import('@supabase/supabase-js').SupabaseClient} supabase
 * @param {string} userId
 * @returns {Promise<RateLimitResult>}
 */
export async function checkAnalyzeRateLimit(supabase, userId) {
  const since = new Date(Date.now() - WINDOW_SECONDS * 1000).toISOString();

  const { count, error } = await supabase
    .from("form_analyses")
    .select("user_id", { count: "exact", head: true })
    .eq("user_id", userId)
    .gte("created_at", since);

  if (error) {
    console.error("Rate limit check failed:", error);
    return {
      allowed: true,
      limit: HOURLY_LIMIT,
      remaining: HOURLY_LIMIT,
      retryAfter: 0,
    };
  }

  const used = count ?? 0;
  const remaining = Math.max(0, HOURLY_LIMIT - used);

  return {
    allowed: used < HOURLY_LIMIT,
    limit: HOURLY_LIMIT,
    remaining,
    retryAfter: remaining > 0 ? 0 : WINDOW_SECONDS,
  };
}

export function rateLimitHeaders(result) {
  const headers = {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
  };
  if (result.retryAfter > 0) {
    headers["Retry-After"] = String(result.retryAfter);
  }
  return headers;
}
