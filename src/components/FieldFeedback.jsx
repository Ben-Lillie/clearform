"use client";

import { useState } from "react";
import { ThumbsUp, ThumbsDown } from "lucide-react";

export default function FieldFeedback({ analysisId, sectionName, fieldName }) {
  const [rating, setRating] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  if (!analysisId) return null;

  const submit = async (newRating) => {
    if (submitting || rating === newRating) return;
    setSubmitting(true);
    setError(null);
    const previous = rating;
    setRating(newRating);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ analysisId, sectionName, fieldName, rating: newRating }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Could not save feedback.");
      }
    } catch (err) {
      setRating(previous);
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const baseBtn =
    "p-1.5 rounded-md transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-50";

  return (
    <div className="flex items-center gap-1 print:hidden">
      <span className="text-xs text-gray-400 mr-1">Helpful?</span>
      <button
        type="button"
        onClick={() => submit("up")}
        disabled={submitting}
        aria-label="This explanation was helpful"
        aria-pressed={rating === "up"}
        className={`${baseBtn} ${
          rating === "up"
            ? "bg-emerald-100 text-emerald-700"
            : "text-gray-400 hover:bg-gray-100 hover:text-emerald-600"
        }`}
      >
        <ThumbsUp className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => submit("down")}
        disabled={submitting}
        aria-label="This explanation was not helpful"
        aria-pressed={rating === "down"}
        className={`${baseBtn} ${
          rating === "down"
            ? "bg-red-100 text-red-700"
            : "text-gray-400 hover:bg-gray-100 hover:text-red-600"
        }`}
      >
        <ThumbsDown className="w-3.5 h-3.5" />
      </button>
      {error && <span className="text-xs text-red-600 ml-1">{error}</span>}
    </div>
  );
}
