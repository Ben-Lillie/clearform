"use client";

import { useState, useCallback } from "react";
import Header from "@/components/Header";
import FileUpload from "@/components/FileUpload";
import FormAnalysis from "@/components/FormAnalysis";
import ExampleBrowser from "@/components/ExampleBrowser";
import UpgradePrompt from "@/components/UpgradePrompt";
import LoadingState from "@/components/LoadingState";
import { useAuth } from "@/context/AuthContext";
import { RotateCcw, AlertCircle } from "lucide-react";

export default function Home() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [language, setLanguage] = useState("English");
  const { user, isPro, loading: authLoading } = useAuth();

  const analyzeForm = useCallback(
    async (base64, mimeType, lang) => {
      setLoading(true);
      setError(null);
      setAnalysis(null);

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            image: base64,
            mimeType,
            language: lang || language,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Analysis failed. Please try again.");
        }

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
    (file) => {
      setFile(file);

      if (file.type === "application/pdf") {
        setPreview(null);
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target.result;
        const base64 = dataUrl.split(",")[1];

        if (file.type !== "application/pdf") {
          setPreview(dataUrl);
        }

        analyzeForm(base64, file.type);
      };
      reader.readAsDataURL(file);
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
        {/* Hero text - only show when no analysis */}
        {!analysis && !loading && (
          <div className="text-center space-y-2 py-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Understand any form, in your language
            </h2>
            <p className="text-sm text-gray-500 max-w-md mx-auto">
              Browse free examples or upload your own government form for a simple, step-by-step guide.
            </p>
          </div>
        )}

        {/* Upload area — gated behind auth + pro */}
        {canUpload ? (
          <FileUpload
            onFile={handleFile}
            preview={preview}
            onClear={handleReset}
            disabled={loading}
          />
        ) : (
          !analysis && !loading && <UpgradePrompt />
        )}

        {/* Loading state */}
        {loading && <LoadingState />}

        {/* Error state */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 animate-fade-in">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-800">Something went wrong</p>
              <p className="text-sm text-red-600 mt-1">{error}</p>
              <button
                onClick={handleReset}
                className="mt-2 text-sm text-red-700 hover:text-red-800 font-medium underline cursor-pointer"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        {/* Analysis results */}
        {analysis && (
          <>
            <FormAnalysis analysis={analysis} />

            <div className="flex justify-center pt-2 pb-8">
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Analyze another form
              </button>
            </div>
          </>
        )}

        {/* Example forms — always visible when idle */}
        {!analysis && !loading && !error && <ExampleBrowser />}

        {/* Footer */}
        <footer className="text-center py-6 border-t border-gray-200">
          <p className="text-xs text-gray-400">
            ClearForm uses AI to help you understand forms. Always verify
            important details with the issuing agency.
          </p>
        </footer>
      </main>
    </div>
  );
}
