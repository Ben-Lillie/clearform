"use client";

import { Globe } from "lucide-react";

const LANGUAGES = [
  { code: "en", label: "English", native: "English" },
  { code: "es", label: "Spanish", native: "Español" },
  { code: "fr", label: "French", native: "Français" },
  { code: "ar", label: "Arabic", native: "العربية" },
  { code: "zh", label: "Chinese (Simplified)", native: "简体中文" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "pt", label: "Portuguese", native: "Português" },
  { code: "uk", label: "Ukrainian", native: "Українська" },
  { code: "so", label: "Somali", native: "Soomaali" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
  { code: "pl", label: "Polish", native: "Polski" },
  { code: "tl", label: "Tagalog", native: "Tagalog" },
];

export default function LanguageSelector({ value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <Globe className="w-4 h-4 text-gray-400" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-sm border border-gray-300 rounded-lg px-2 py-1.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 cursor-pointer"
        aria-label="Select language"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.label}>
            {lang.native}
          </option>
        ))}
      </select>
    </div>
  );
}
