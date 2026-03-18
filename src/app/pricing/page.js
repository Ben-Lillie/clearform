"use client";

import { FileText, ArrowLeft } from "lucide-react";
import Link from "next/link";
import PricingCard from "@/components/PricingCard";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function PricingPage() {
  const { user, isPro } = useAuth();
  const router = useRouter();

  async function handleCheckout() {
    if (!user) {
      router.push("/login");
      return;
    }

    const res = await fetch("/api/billing/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ priceKey: "clearform_pro" }),
    });
    const data = await res.json();
    if (data.url) {
      window.location.href = data.url;
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to ClearForm
        </Link>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="bg-primary-600 text-white p-2 rounded-lg">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-gray-900">ClearForm</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Simple pricing</h1>
          <p className="text-gray-600 mt-2 max-w-md mx-auto">
            Try with free examples, or go Pro for unlimited form analysis.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <PricingCard
            name="Free"
            price="£0"
            features={[
              "5 pre-analyzed example forms",
              "Full field-by-field guides",
              "10+ languages supported",
              "Browse & learn for free",
            ]}
            cta="Browse examples"
            onClick={() => router.push("/")}
            current={user && !isPro}
          />
          <PricingCard
            name="Pro"
            price="£7"
            period="month"
            highlighted
            features={[
              "Upload any form (photo or PDF)",
              "Unlimited analyses",
              "All 10+ languages",
              "Priority processing",
              "Cancel anytime",
            ]}
            cta="Get Pro"
            onClick={handleCheckout}
            current={isPro}
          />
        </div>

        <div className="text-center mt-10 text-sm text-gray-500 space-y-1">
          <p>All prices in GBP. Cancel anytime from your account.</p>
          <p>Powered by Stripe for secure payments.</p>
        </div>
      </div>
    </div>
  );
}
