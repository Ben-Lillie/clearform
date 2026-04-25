const LANGUAGE_TO_LOCALE = {
  English: "en-US",
  Spanish: "es-ES",
  French: "fr-FR",
  Arabic: "ar-SA",
  "Chinese (Simplified)": "zh-CN",
  Hindi: "hi-IN",
  Portuguese: "pt-BR",
  Ukrainian: "uk-UA",
  Somali: "so-SO",
  Bengali: "bn-IN",
  Polish: "pl-PL",
  Tagalog: "fil-PH",
};

export function localeForLanguage(language) {
  return LANGUAGE_TO_LOCALE[language] || "en-US";
}

export function pickVoice(locale) {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length === 0) return null;

  const exact = voices.find((v) => v.lang.toLowerCase() === locale.toLowerCase());
  if (exact) return exact;

  const prefix = locale.split("-")[0].toLowerCase();
  return voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) || null;
}

export function serializeAnalysisForSpeech(analysis) {
  if (!analysis) return "";

  const parts = [];
  if (analysis.formName) parts.push(analysis.formName + ".");
  if (analysis.purpose) parts.push(analysis.purpose);
  if (analysis.whoNeedsThis) parts.push("Who needs this form. " + analysis.whoNeedsThis);

  if (analysis.whatYouNeed?.length) {
    parts.push("What you will need.");
    parts.push(analysis.whatYouNeed.join(". "));
  }

  if (analysis.importantNotes?.length) {
    parts.push("Important notes.");
    parts.push(analysis.importantNotes.join(". "));
  }

  if (analysis.sections?.length) {
    parts.push("Field by field guide.");
    for (const section of analysis.sections) {
      parts.push("Section: " + section.sectionName + ".");
      const fields = section.fields || [];
      fields.forEach((field, i) => {
        parts.push(`Field ${i + 1}: ${field.fieldName}. ${field.explanation}`);
        if (field.tips) parts.push("Tip: " + field.tips);
        if (field.commonMistakes) parts.push("Watch out: " + field.commonMistakes);
      });
    }
  }

  if (analysis.nextSteps) parts.push("What to do next. " + analysis.nextSteps);

  return parts.filter(Boolean).join(" ");
}
