"use client";

import { FileText, ArrowLeft } from "lucide-react";
import Link from "next/link";
import PricingCard from "@/components/PricingCard";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

function PricingContent() {
  const { user, isPro } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const cancelled = searchParams.get("checkout") === "cancelled";

  async function handleCheckout() {
    if (!user) { router.push("/login"); return; }
    const res = await fetch("/api/billing/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else alert(data.error || "Something went wrong");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to ClearForm
        </Link>

        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary-600 text-white px-3 py-1.5 rounded-lg mb-4">
            <FileText className="w-5 h-5" />
            <span className="font-bold">ClearForm</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Simple, transparent pricing</h1>
          <p className="text-gray-500 mt-2">Try free examples, then upgrade when you need your own form analyzed.</p>
        </div>

        {cancelled && (
          <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4 text-center text-sm text-amber-800">
            Checkout was cancelled. You can try again whenever you're ready.
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <PricingCard
            name="Free"
            price="£0"
            features={[
              "5 pre-analyzed example forms",
              "Full field-by-field breakdowns",
              "Multiple languages on examples",
              "No account required for examples",
            ]}
            cta={user ? "Current plan" : "Try examples"}
            current={user && !isPro}
            onClick={() => router.push("/")}
          />
          <PricingCard
            name="Pro"
            price="£7"
            period="month"
            highlighted
            features={[
              "Upload unlimited forms",
              "Analyze any government document",
              "Photos, scans, and PDFs supported",
              "12+ languages",
              "Priority AI processing",
            ]}
            cta={isPro ? "Current plan" : user ? "Upgrade now" : "Get started"}
            current={isPro}
            onClick={handleCheckout}
          />
        </div>

        <div className="text-center mt-10 space-y-2">
          <p className="text-xs text-gray-400">Powered by Google Gemini AI. Cancel anytime.</p>
          <p className="text-xs text-gray-400">Payments processed securely by Stripe.</p>
          <p className="text-xs text-gray-400 space-x-2 pt-2">
            <Link href="/privacy" className="hover:text-gray-600">Privacy</Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-gray-600">Terms</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <PricingContent />
    </Suspense>
  );
}
