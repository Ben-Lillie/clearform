import { describe, it, expect, vi, beforeEach } from "vitest";

function makeSupabase(response) {
  return {
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        eq: vi.fn(() => ({
          gte: vi.fn(() => Promise.resolve(response)),
        })),
      })),
    })),
  };
}

describe("checkAnalyzeRateLimit", () => {
  beforeEach(() => {
    vi.resetModules();
    delete process.env.ANALYZE_HOURLY_LIMIT;
  });

  it("allows the request when under the limit and reports remaining", async () => {
    const { checkAnalyzeRateLimit } = await import("./rate-limit.js");
    const supabase = makeSupabase({ count: 5, error: null });

    const result = await checkAnalyzeRateLimit(supabase, "user-1");

    expect(result.allowed).toBe(true);
    expect(result.limit).toBe(30);
    expect(result.remaining).toBe(25);
    expect(result.retryAfter).toBe(0);
    expect(supabase.from).toHaveBeenCalledWith("form_analyses");
  });

  it("blocks the request when at or over the limit", async () => {
    const { checkAnalyzeRateLimit } = await import("./rate-limit.js");
    const supabase = makeSupabase({ count: 30, error: null });

    const result = await checkAnalyzeRateLimit(supabase, "user-1");

    expect(result.allowed).toBe(false);
    expect(result.remaining).toBe(0);
    expect(result.retryAfter).toBe(3600);
  });

  it("respects the ANALYZE_HOURLY_LIMIT env override", async () => {
    process.env.ANALYZE_HOURLY_LIMIT = "5";
    const { checkAnalyzeRateLimit } = await import("./rate-limit.js");
    const supabase = makeSupabase({ count: 5, error: null });

    const result = await checkAnalyzeRateLimit(supabase, "user-1");

    expect(result.limit).toBe(5);
    expect(result.allowed).toBe(false);
  });

  it("fails open when the database errors", async () => {
    const { checkAnalyzeRateLimit } = await import("./rate-limit.js");
    const supabase = makeSupabase({
      count: null,
      error: { message: "boom" },
    });

    const result = await checkAnalyzeRateLimit(supabase, "user-1");

    expect(result.allowed).toBe(true);
    expect(result.remaining).toBe(30);
  });
});

describe("rateLimitHeaders", () => {
  it("includes Retry-After only when blocked", async () => {
    const { rateLimitHeaders } = await import("./rate-limit.js");

    expect(rateLimitHeaders({ limit: 30, remaining: 5, retryAfter: 0 })).toEqual({
      "X-RateLimit-Limit": "30",
      "X-RateLimit-Remaining": "5",
    });

    expect(rateLimitHeaders({ limit: 30, remaining: 0, retryAfter: 3600 })).toEqual({
      "X-RateLimit-Limit": "30",
      "X-RateLimit-Remaining": "0",
      "Retry-After": "3600",
    });
  });
});
