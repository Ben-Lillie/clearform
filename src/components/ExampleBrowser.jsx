"use client";

import { useState } from "react";
import { FileText, ArrowLeft, Crown, Sparkles } from "lucide-react";
import { EXAMPLE_ANALYSES } from "@/data/examples";
import FormAnalysis from "./FormAnalysis";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function ExampleBrowser() {
  const [selectedExample, setSelectedExample] = useState(null);
  const { user, isPro } = useAuth();

  if (selectedExample) {
    const example = EXAMPLE_ANALYSES.find((e) => e.id === selectedExample);
    return (
      <div className="space-y-4">
        <button
          onClick={() => setSelectedExample(null)}
          className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to examples
        </button>

        <div className="bg-primary-50 border border-primary-200 rounded-xl p-4 flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-primary-800">This is a free example</p>
            <p className="text-xs text-primary-600 mt-0.5">
              {isPro ? (
                "You have Pro — upload your own forms above!"
              ) : (
                <>
                  Want to analyze your own forms?{" "}
                  <Link href="/pricing" className="underline font-medium">
                    Upgrade to Pro →
                  </Link>
                </>
              )}
            </p>
          </div>
        </div>

        <FormAnalysis analysis={example.analysis} />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
          Try free examples
        </h3>
        <span className="text-xs text-gray-400">{EXAMPLE_ANALYSES.length} forms</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {EXAMPLE_ANALYSES.map((example) => (
          <button
            key={example.id}
            onClick={() => setSelectedExample(example.id)}
            className="flex items-start gap-3 p-4 bg-white border border-gray-200 rounded-xl hover:border-primary-300 hover:shadow-sm transition-all group text-left cursor-pointer"
          >
            <div className="bg-gray-100 group-hover:bg-primary-50 text-gray-400 group-hover:text-primary-500 p-2 rounded-lg transition-colors">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900 group-hover:text-primary-700 transition-colors">
                {example.name}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{example.country}</p>
              <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                {example.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      <p className="text-xs text-gray-400 text-center pt-1">
        Click any example to see a full analysis — no account needed
      </p>
    </div>
  );
}
