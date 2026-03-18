"use client";

import { Check, Crown } from "lucide-react";

export default function PricingCard({ name, price, period, features, highlighted, cta, onClick, current }) {
  return (
    <div
      className={`rounded-2xl border-2 p-6 flex flex-col ${
        highlighted
          ? "border-primary-500 bg-white shadow-lg shadow-primary-100 relative"
          : "border-gray-200 bg-white"
      }`}
    >
      {highlighted && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full flex items-center gap-1">
          <Crown className="w-3 h-3" /> Most Popular
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900">{name}</h3>
        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-4xl font-bold text-gray-900">{price}</span>
          {period && <span className="text-sm text-gray-500">/{period}</span>}
        </div>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
            <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${highlighted ? "text-primary-600" : "text-gray-400"}`} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {current ? (
        <div className="text-center py-2.5 text-sm font-medium text-gray-500 bg-gray-100 rounded-lg">
          Current plan
        </div>
      ) : (
        <button
          onClick={onClick}
          className={`w-full py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
            highlighted
              ? "bg-primary-600 text-white hover:bg-primary-700"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {cta}
        </button>
      )}
    </div>
  );
}
