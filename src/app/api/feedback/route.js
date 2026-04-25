import { createClient, createServiceClient } from "@/lib/supabase-server";

export async function POST(request) {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return Response.json({ error: "Authentication required." }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const { analysisId, fieldName, sectionName, rating, comment } = body || {};

  if (!analysisId || typeof analysisId !== "string") {
    return Response.json({ error: "analysisId is required." }, { status: 400 });
  }
  if (!fieldName || typeof fieldName !== "string") {
    return Response.json({ error: "fieldName is required." }, { status: 400 });
  }
  if (rating !== "up" && rating !== "down") {
    return Response.json({ error: "rating must be 'up' or 'down'." }, { status: 400 });
  }
  if (comment != null && (typeof comment !== "string" || comment.length > 1000)) {
    return Response.json({ error: "comment must be a string under 1000 characters." }, { status: 400 });
  }

  const admin = createServiceClient();
  const { error: insertError } = await admin
    .from("form_analysis_feedback")
    .upsert(
      {
        user_id: user.id,
        analysis_id: analysisId,
        section_name: sectionName?.slice(0, 200) || null,
        field_name: fieldName.slice(0, 200),
        rating,
        comment: comment?.slice(0, 1000) || null,
      },
      { onConflict: "user_id,analysis_id,field_name" }
    );

  if (insertError) {
    console.error("Feedback insert failed:", insertError);
    return Response.json({ error: "Could not save feedback." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
