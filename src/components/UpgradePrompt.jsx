"use client";

import { Lock, Crown, LogIn } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function UpgradePrompt() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="bg-gradient-to-br from-primary-50 to-indigo-50 rounded-xl border border-primary-200 p-6 text-center space-y-3">
        <div className="bg-primary-100 text-primary-600 p-3 rounded-full inline-flex">
          <LogIn className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-gray-900">Sign in to upload forms</h3>
        <p className="text-sm text-gray-600 max-w-sm mx-auto">
          Create a free account to try ClearForm, or upgrade to Pro for unlimited analyses.
        </p>
        <div className="flex items-center justify-center gap-3 pt-1">
          <Link
            href="/login"
            className="px-5 py-2.5 bg-primary-600 text-white text-sm font-semibold rounded-lg hover:bg-primary-700 transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/pricing"
            className="px-5 py-2.5 text-sm font-medium text-primary-700 hover:text-primary-800 transition-colors"
          >
            View pricing →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200 p-6 text-center space-y-3">
      <div className="bg-amber-100 text-amber-600 p-3 rounded-full inline-flex">
        <Crown className="w-6 h-6" />
      </div>
      <h3 className="text-lg font-bold text-gray-900">Upgrade to Pro</h3>
      <p className="text-sm text-gray-600 max-w-sm mx-auto">
        Upload and analyze unlimited government forms in any language. Just £7/month.
      </p>
      <Link
        href="/pricing"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 text-white text-sm font-semibold rounded-lg hover:bg-amber-600 transition-colors"
      >
        <Crown className="w-4 h-4" />
        Upgrade now
      </Link>
    </div>
  );
}
