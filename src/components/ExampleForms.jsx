"use client";

import { FileText } from "lucide-react";

const EXAMPLES = [
  {
    name: "W-4 Tax Withholding",
    country: "🇺🇸 United States",
    description: "Employee tax withholding form — one of the most common US forms",
    url: "https://www.irs.gov/pub/irs-pdf/fw4.pdf",
  },
  {
    name: "DS-160 Visa Application",
    country: "🇺🇸 United States",
    description: "Nonimmigrant visa application for visiting the US",
    url: "https://travel.state.gov/content/travel/en/us-visas/visa-information-resource/forms/ds-160-online-nonimmigrant-visa-application.html",
  },
  {
    name: "Universal Credit (UC1)",
    country: "🇬🇧 United Kingdom",
    description: "Benefits application for housing, income, and living costs",
    url: "https://www.gov.uk/universal-credit/how-to-claim",
  },
  {
    name: "I-130 Petition",
    country: "🇺🇸 United States",
    description: "Petition for alien relative — family-based immigration",
    url: "https://www.uscis.gov/sites/default/files/document/forms/i-130.pdf",
  },
];

export default function ExampleForms() {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider px-1">
        Try with a common form
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {EXAMPLES.map((form) => (
          <a
            key={form.name}
            href={form.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 p-3 bg-white border border-gray-200 rounded-xl hover:border-primary-300 hover:shadow-sm transition-all group"
          >
            <div className="bg-gray-100 group-hover:bg-primary-50 text-gray-400 group-hover:text-primary-500 p-2 rounded-lg transition-colors">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900 group-hover:text-primary-700 transition-colors">
                {form.name}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{form.country}</p>
              <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                {form.description}
              </p>
            </div>
          </a>
        ))}
      </div>
      <p className="text-xs text-gray-400 text-center px-4">
        Download or screenshot a form, then upload it above ↑
      </p>
    </div>
  );
}
