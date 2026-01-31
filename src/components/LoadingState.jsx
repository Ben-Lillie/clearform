"use client";

import { useState, useEffect } from "react";
import { Scan, Brain, Languages, FileText } from "lucide-react";

const PHASES = [
  { icon: Scan, text: "Reading your form...", delay: 0 },
  { icon: Brain, text: "Identifying fields and sections...", delay: 3000 },
  { icon: Languages, text: "Preparing your guide...", delay: 7000 },
  { icon: FileText, text: "Almost ready...", delay: 12000 },
];

export default function LoadingState() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = PHASES.slice(1).map((p, i) =>
      setTimeout(() => setPhase(i + 1), p.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  const current = PHASES[phase];
  const Icon = current.icon;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm animate-fade-in">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="bg-primary-100 text-primary-600 p-4 rounded-full">
            <Icon className="w-6 h-6" />
          </div>
          <div className="absolute -bottom-1 -right-1 flex gap-0.5">
            <span className="loading-dot" />
            <span className="loading-dot" />
            <span className="loading-dot" />
          </div>
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-gray-700">{current.text}</p>
          <p className="text-xs text-gray-400 mt-1">
            This usually takes 10-20 seconds
          </p>
        </div>

        {/* Progress skeleton */}
        <div className="w-full max-w-sm space-y-3 mt-2">
          <div className="h-4 animate-shimmer rounded-lg" />
          <div className="h-4 animate-shimmer rounded-lg w-4/5" />
          <div className="h-4 animate-shimmer rounded-lg w-3/5" />
        </div>
      </div>
    </div>
  );
}
