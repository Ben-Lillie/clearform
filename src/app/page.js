"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import FileUpload from "@/components/FileUpload";
import FormAnalysis from "@/components/FormAnalysis";
import ExampleBrowser from "@/components/ExampleBrowser";
import LoadingState from "@/components/LoadingState";
import UpgradePrompt from "@/components/UpgradePrompt";
import { useAuth } from "@/context/AuthContext";
import { RotateCcw, AlertCircle, CheckCircle2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { compressImage } from "@/lib/compress-image";

function HomeContent() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [language, setLanguage] = useState("English");
  const { user, isPro, loading: authLoading } = useAuth();
  const searchParams = useSearchParams();
  const checkoutSuccess = searchParams.get("checkout") === "success";

  const analyzeForm = useCallback(
    async (base64, mimeType, lang) => {
      setLoading(true);
      setError(null);
      setAnalysis(null);

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ image: base64, mimeType, language: lang || language }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Analysis failed. Please try again.");
        setAnalysis(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [language]
  );

  const handleFile = useCallback(
    async (file) => {
      const processed = await compressImage(file);
      setFile(processed);
      if (processed.type === "application/pdf") setPreview(null);
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target.result;
        const base64 = dataUrl.split(",")[1];
        if (processed.type !== "application/pdf") setPreview(dataUrl);
        analyzeForm(base64, processed.type);
      };
      reader.readAsDataURL(processed);
    },
    [analyzeForm]
  );

  const handleLanguageChange = useCallback(
    (lang) => {
      setLanguage(lang);
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const base64 = e.target.result.split(",")[1];
          analyzeForm(base64, file.type, lang);
        };
        reader.readAsDataURL(file);
      }
    },
    [file, analyzeForm]
  );

  const handleReset = useCallback(() => {
    setFile(null);
    setPreview(null);
    setAnalysis(null);
    setError(null);
  }, []);

  const canUpload = user && isPro;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header language={language} onLanguageChange={handleLanguageChange} />

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {checkoutSuccess && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-green-800">Welcome to Pro! 🎉</p>
              <p className="text-xs text-green-600 mt-0.5">You can now upload and analyze any form.</p>
            </div>
          </div>
        )}

        {!analysis && !loading && (
          <div className="text-center space-y-2 py-4">
            <h2 className="text-2xl font-bold text-gray-900">Understand any form, in your language</h2>
            <p className="text-sm text-gray-500 max-w-md mx-auto">
              Upload or photograph a government form and get a simple, step-by-step guide to help you fill it out correctly.
            </p>
          </div>
        )}

        {canUpload ? (
          <FileUpload onFile={handleFile} preview={preview} file={file} onClear={handleReset} disabled={loading} />
        ) : (
          !analysis && !loading && <UpgradePrompt />
        )}

        {loading && <LoadingState />}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 animate-fade-in">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-800">Something went wrong</p>
              <p className="text-sm text-red-600 mt-1">{error}</p>
              <button onClick={handleReset} className="mt-2 text-sm text-red-700 hover:text-red-800 font-medium underline cursor-pointer">Try again</button>
            </div>
          </div>
        )}

        {analysis && (
          <>
            <FormAnalysis analysis={analysis} language={language} />
            <div className="flex justify-center pt-2 pb-8">
              <button onClick={handleReset} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-colors cursor-pointer">
                <RotateCcw className="w-4 h-4" /> Analyze another form
              </button>
            </div>
          </>
        )}

        {!analysis && !loading && !error && <ExampleBrowser />}

        <footer className="text-center py-6 border-t border-gray-200 space-y-2">
          <p className="text-xs text-gray-400">ClearForm uses AI to help you understand forms. Always verify important details with the issuing agency.</p>
          <p className="text-xs text-gray-400 space-x-2">
            <Link href="/privacy" className="hover:text-gray-600">Privacy</Link>
            <span>·</span>
            <Link href="/terms" className="hover:text-gray-600">Terms</Link>
            <span>·</span>
            <Link href="/pricing" className="hover:text-gray-600">Pricing</Link>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <HomeContent />
    </Suspense>
  );
}
