import { describe, it, expect, vi, beforeEach } from "vitest";

const { generateContentMock, getGenerativeModelMock } = vi.hoisted(() => ({
  generateContentMock: vi.fn(),
  getGenerativeModelMock: vi.fn(),
}));

vi.mock("@google/generative-ai", () => ({
  SchemaType: {
    OBJECT: "OBJECT",
    STRING: "STRING",
    ARRAY: "ARRAY",
  },
  GoogleGenerativeAI: class {
    getGenerativeModel(config) {
      getGenerativeModelMock(config);
      return { generateContent: generateContentMock };
    }
  },
}));

describe("analyzeForm", () => {
  beforeEach(() => {
    vi.resetModules();
    generateContentMock.mockReset();
    getGenerativeModelMock.mockReset();
    delete process.env.GEMINI_MODEL;
    process.env.GEMINI_API_KEY = "test-key";
  });

  it("returns the parsed JSON from Gemini", async () => {
    const fakeAnalysis = {
      formName: "Form X",
      country: "UK",
      agency: "HMRC",
      purpose: "Pay your taxes.",
      whoNeedsThis: "Anyone earning income.",
      whatYouNeed: ["NI number"],
      sections: [],
      importantNotes: [],
      nextSteps: "Submit online.",
    };
    generateContentMock.mockResolvedValue({
      response: { text: () => JSON.stringify(fakeAnalysis) },
    });

    const { analyzeForm } = await import("./gemini.js");
    const result = await analyzeForm("base64data", "image/png", "English");

    expect(result).toEqual(fakeAnalysis);
  });

  it("uses the configured model and structured output", async () => {
    process.env.GEMINI_MODEL = "gemini-3-flash-preview";
    generateContentMock.mockResolvedValue({
      response: { text: () => "{}" },
    });

    const { analyzeForm } = await import("./gemini.js");
    await analyzeForm("data", "image/jpeg", "Spanish");

    expect(getGenerativeModelMock).toHaveBeenCalledWith(
      expect.objectContaining({
        model: "gemini-3-flash-preview",
        generationConfig: expect.objectContaining({
          responseMimeType: "application/json",
          responseSchema: expect.any(Object),
          temperature: 0.3,
        }),
      })
    );
  });

  it("passes the image bytes and language-aware prompt", async () => {
    generateContentMock.mockResolvedValue({
      response: { text: () => "{}" },
    });

    const { analyzeForm } = await import("./gemini.js");
    await analyzeForm("BASE64==", "image/webp", "Bengali");

    expect(generateContentMock).toHaveBeenCalledTimes(1);
    const [args] = generateContentMock.mock.calls[0];
    expect(args).toHaveLength(2);
    expect(args[0].text).toContain("ClearForm");
    expect(args[0].text).toContain("Bengali");
    expect(args[1].inlineData).toEqual({
      data: "BASE64==",
      mimeType: "image/webp",
    });
  });

  it("propagates Gemini errors to the caller", async () => {
    generateContentMock.mockRejectedValue(new Error("boom"));

    const { analyzeForm } = await import("./gemini.js");
    await expect(analyzeForm("d", "image/png", "English")).rejects.toThrow("boom");
  });

  it("throws when Gemini returns invalid JSON", async () => {
    generateContentMock.mockResolvedValue({
      response: { text: () => "not json" },
    });

    const { analyzeForm } = await import("./gemini.js");
    await expect(analyzeForm("d", "image/png", "English")).rejects.toThrow();
  });
});
