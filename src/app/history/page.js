import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, FileText, Crown, ClipboardList } from "lucide-react";
import { createClient, createServiceClient } from "@/lib/supabase-server";

export const metadata = {
  title: "Analysis history",
  description: "Review forms you've previously analyzed with ClearForm.",
};

export const dynamic = "force-dynamic";

const PAGE_SIZE = 50;

function formatDate(value) {
  try {
    return new Date(value).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return value;
  }
}

export default async function HistoryPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?redirect=/history");
  }

  const admin = createServiceClient();

  const [{ data: subscription }, { data: analyses, error: analysesError }] = await Promise.all([
    admin
      .from("subscriptions")
      .select("tier, status")
      .eq("user_id", user.id)
      .eq("product", "clearform")
      .in("status", ["active", "trialing"])
      .maybeSingle(),
    admin
      .from("form_analyses")
      .select("id, form_name, form_country, language, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(PAGE_SIZE),
  ]);

  const isPro = subscription?.tier === "pro";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to ClearForm
        </Link>

        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ClipboardList className="w-5 h-5 text-primary-600" />
              <h1 className="text-2xl font-bold text-gray-900">Analysis history</h1>
            </div>
            <p className="text-sm text-gray-500">
              The last {PAGE_SIZE} forms you&apos;ve analyzed.
            </p>
          </div>
          {!isPro && (
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
            >
              <Crown className="w-3.5 h-3.5" /> Upgrade to Pro
            </Link>
          )}
        </div>

        {analysesError && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
            Could not load history. Please try again.
          </div>
        )}

        {!analysesError && (!analyses || analyses.length === 0) && (
          <div className="bg-white border border-gray-200 rounded-xl p-8 text-center">
            <FileText className="w-8 h-8 text-gray-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-700">No analyses yet</p>
            <p className="text-xs text-gray-500 mt-1">
              {isPro
                ? "Upload your first form to see it here."
                : "Try the free examples or upgrade to Pro to analyze your own forms."}
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 mt-4 px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors"
            >
              Get started
            </Link>
          </div>
        )}

        {analyses && analyses.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
            {analyses.map((row) => (
              <div
                key={row.id}
                className="px-5 py-4 flex items-start gap-4 hover:bg-gray-50 transition-colors"
              >
                <div className="bg-primary-50 text-primary-600 p-2 rounded-lg flex-shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {row.form_name || "Unknown form"}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {[row.form_country, row.language].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <p className="text-xs text-gray-400 flex-shrink-0 whitespace-nowrap">
                  {formatDate(row.created_at)}
                </p>
              </div>
            ))}
          </div>
        )}

        <p className="text-xs text-gray-400 mt-6">
          ClearForm only stores the form name, country, and language for each analysis.
          The original image is not retained. See the{" "}
          <Link href="/privacy" className="hover:text-gray-600 underline">
            Privacy Policy
          </Link>{" "}
          for details.
        </p>
      </div>
    </div>
  );
}
