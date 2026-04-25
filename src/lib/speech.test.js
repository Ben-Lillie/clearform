import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  localeForLanguage,
  pickVoice,
  serializeAnalysisForSpeech,
} from "./speech.js";

describe("localeForLanguage", () => {
  it("maps known languages to BCP 47 locales", () => {
    expect(localeForLanguage("English")).toBe("en-US");
    expect(localeForLanguage("Spanish")).toBe("es-ES");
    expect(localeForLanguage("Chinese (Simplified)")).toBe("zh-CN");
    expect(localeForLanguage("Arabic")).toBe("ar-SA");
  });

  it("falls back to en-US for unknown languages", () => {
    expect(localeForLanguage("Klingon")).toBe("en-US");
    expect(localeForLanguage("")).toBe("en-US");
    expect(localeForLanguage(undefined)).toBe("en-US");
  });
});

describe("pickVoice", () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns null when speechSynthesis is unavailable", () => {
    vi.stubGlobal("window", {});
    expect(pickVoice("en-US")).toBeNull();
  });

  it("returns null when no voices are loaded", () => {
    vi.stubGlobal("window", {
      speechSynthesis: { getVoices: () => [] },
    });
    expect(pickVoice("en-US")).toBeNull();
  });

  it("prefers an exact locale match", () => {
    const voices = [
      { name: "A", lang: "en-GB" },
      { name: "B", lang: "en-US" },
      { name: "C", lang: "fr-FR" },
    ];
    vi.stubGlobal("window", {
      speechSynthesis: { getVoices: () => voices },
    });
    expect(pickVoice("en-US").name).toBe("B");
  });

  it("falls back to a language-prefix match", () => {
    const voices = [
      { name: "GB", lang: "en-GB" },
      { name: "FR", lang: "fr-FR" },
    ];
    vi.stubGlobal("window", {
      speechSynthesis: { getVoices: () => voices },
    });
    expect(pickVoice("en-US").name).toBe("GB");
  });

  it("returns null when neither exact nor prefix matches", () => {
    const voices = [{ name: "X", lang: "ja-JP" }];
    vi.stubGlobal("window", {
      speechSynthesis: { getVoices: () => voices },
    });
    expect(pickVoice("en-US")).toBeNull();
  });
});

describe("serializeAnalysisForSpeech", () => {
  it("returns empty string for falsy input", () => {
    expect(serializeAnalysisForSpeech(null)).toBe("");
    expect(serializeAnalysisForSpeech(undefined)).toBe("");
  });

  it("serialises a full analysis in a sensible reading order", () => {
    const analysis = {
      formName: "I-130",
      purpose: "Petition for a relative.",
      whoNeedsThis: "US citizens or residents.",
      whatYouNeed: ["Passport", "Birth certificate"],
      importantNotes: ["File within 30 days"],
      sections: [
        {
          sectionName: "Personal info",
          fields: [
            {
              fieldName: "Full name",
              explanation: "Write your legal name.",
              tips: "Use the name on your passport.",
              commonMistakes: "Skipping middle names.",
            },
          ],
        },
      ],
      nextSteps: "Mail to USCIS.",
    };

    const text = serializeAnalysisForSpeech(analysis);

    expect(text).toContain("I-130");
    expect(text).toContain("Petition for a relative.");
    expect(text).toContain("Who needs this form");
    expect(text).toContain("Passport");
    expect(text).toContain("Important notes");
    expect(text).toContain("File within 30 days");
    expect(text).toContain("Section: Personal info");
    expect(text).toContain("Field 1: Full name");
    expect(text).toContain("Tip: Use the name on your passport.");
    expect(text).toContain("Watch out: Skipping middle names.");
    expect(text).toContain("What to do next");
    expect(text).toContain("Mail to USCIS.");
  });

  it("skips empty sections gracefully", () => {
    const text = serializeAnalysisForSpeech({ formName: "Test" });
    expect(text).toContain("Test");
    expect(text).not.toContain("Section:");
    expect(text).not.toContain("undefined");
  });
});
