import { analyzeForm } from "@/lib/gemini";
import { createClient, createServiceClient } from "@/lib/supabase-server";
import { checkAnalyzeRateLimit, rateLimitHeaders } from "@/lib/rate-limit";

export const maxDuration = 60;

export async function POST(request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { error: "Gemini API key not configured. Set GEMINI_API_KEY in your environment variables." },
        { status: 500 }
      );
    }

    // Check auth
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return Response.json({ error: "Authentication required. Please sign in." }, { status: 401 });
    }

    // Check subscription
    const admin = createServiceClient();
    const { data: sub } = await admin
      .from("subscriptions")
      .select("tier, status")
      .eq("user_id", user.id)
      .eq("product", "clearform")
      .in("status", ["active", "trialing"])
      .maybeSingle();

    if (!sub || sub.tier !== "pro") {
      return Response.json(
        { error: "Pro subscription required. Upgrade to analyze your own forms." },
        { status: 403 }
      );
    }

    const rate = await checkAnalyzeRateLimit(admin, user.id);
    if (!rate.allowed) {
      const minutes = Math.ceil(rate.retryAfter / 60);
      return Response.json(
        {
          error: `You've hit the hourly analysis limit (${rate.limit}). Please try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`,
        },
        { status: 429, headers: rateLimitHeaders(rate) }
      );
    }

    const body = await request.json();
    const { image, mimeType, language } = body;

    if (!image || !mimeType) {
      return Response.json({ error: "Missing image data or mime type." }, { status: 400 });
    }

    const supportedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf"];
    if (!supportedTypes.includes(mimeType)) {
      return Response.json(
        { error: `Unsupported file type: ${mimeType}. Please upload an image (JPEG, PNG, WebP) or PDF.` },
        { status: 400 }
      );
    }

    const analysis = await analyzeForm(image, mimeType, language || "English");

    let analysisId = null;
    try {
      const { data: row } = await admin
        .from("form_analyses")
        .insert({
          user_id: user.id,
          form_name: analysis.formName || "Unknown",
          form_country: analysis.country || null,
          language: language || "English",
        })
        .select("id")
        .single();
      analysisId = row?.id ?? null;
    } catch (trackErr) {
      console.error("Failed to track analysis:", trackErr);
    }

    return Response.json(
      { ...analysis, analysisId },
      {
        headers: rateLimitHeaders({ ...rate, remaining: Math.max(0, rate.remaining - 1) }),
      }
    );
  } catch (err) {
    console.error("Analysis error:", err);

    const message =
      err.message?.includes("API_KEY") || err.message?.includes("403")
        ? "Invalid Gemini API key. Please check your GEMINI_API_KEY."
        : err.message?.includes("SAFETY")
        ? "The image was blocked by safety filters. Please try a different image."
        : "Something went wrong analyzing the form. Please try again.";

    return Response.json({ error: message }, { status: 500 });
  }
}
