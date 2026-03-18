"use client";

import { FileText } from "lucide-react";
import LanguageSelector from "./LanguageSelector";
import AuthButton from "./AuthButton";
import Link from "next/link";

export default function Header({ language, onLanguageChange }) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary-600 text-white p-1.5 rounded-lg">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-tight">ClearForm</h1>
            <p className="text-xs text-gray-500 hidden sm:block">
              Understand any form, in your language
            </p>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          <LanguageSelector value={language} onChange={onLanguageChange} />
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
