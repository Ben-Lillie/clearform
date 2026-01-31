import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const ANALYSIS_SCHEMA = {
  type: SchemaType.OBJECT,
  properties: {
    formName: {
      type: SchemaType.STRING,
      description: "Official name of the form",
    },
    formCode: {
      type: SchemaType.STRING,
      description: "Form number or code if visible (e.g. UC1, I-130, DS-160)",
    },
    country: {
      type: SchemaType.STRING,
      description: "Country this form is from",
    },
    agency: {
      type: SchemaType.STRING,
      description: "Government agency or organization that issued this form",
    },
    purpose: {
      type: SchemaType.STRING,
      description:
        "2-3 sentence plain-language explanation of what this form is for",
    },
    whoNeedsThis: {
      type: SchemaType.STRING,
      description: "Who typically needs to fill out this form",
    },
    whatYouNeed: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
      description:
        "List of documents or information needed to complete this form",
    },
    sections: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          sectionName: {
            type: SchemaType.STRING,
            description: "Name or title of this section",
          },
          fields: {
            type: SchemaType.ARRAY,
            items: {
              type: SchemaType.OBJECT,
              properties: {
                fieldName: {
                  type: SchemaType.STRING,
                  description: "Label or name of the field",
                },
                explanation: {
                  type: SchemaType.STRING,
                  description:
                    "What to write here, explained simply",
                },
                tips: {
                  type: SchemaType.STRING,
                  description: "Helpful tip for filling this out correctly",
                },
                commonMistakes: {
                  type: SchemaType.STRING,
                  description: "Common error to avoid for this field",
                },
              },
              required: ["fieldName", "explanation"],
            },
          },
        },
        required: ["sectionName", "fields"],
      },
    },
    importantNotes: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
      description: "Important warnings, deadlines, or things to be aware of",
    },
    nextSteps: {
      type: SchemaType.STRING,
      description:
        "What to do after completing the form (where to submit, what happens next)",
    },
    helpResources: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
      description: "Where to get help if needed",
    },
  },
  required: [
    "formName",
    "country",
    "agency",
    "purpose",
    "whoNeedsThis",
    "whatYouNeed",
    "sections",
    "importantNotes",
    "nextSteps",
  ],
};

function buildPrompt(language) {
  return `You are ClearForm, an expert at helping people understand government and official forms. Your job is to make bureaucracy accessible to everyone — immigrants, elderly people, people with low literacy, and anyone who finds forms confusing.

Analyze the uploaded form image carefully and provide a comprehensive, easy-to-follow guide.

IMPORTANT GUIDELINES:
- Use simple, everyday language (aim for a 6th-grade reading level)
- Avoid jargon — if you must use a technical term, explain it in parentheses
- Be encouraging and reassuring in tone
- If you cannot read a field clearly, mention that and give your best interpretation
- Be practical and actionable — tell people exactly what to write, not abstract descriptions
- Include real-world examples where helpful (e.g., "Write your full name as it appears on your passport, like: Maria Garcia Lopez")
- ALL text in your response must be in: ${language}
- If the image is not a form, explain what you see and suggest uploading a government form instead`;
}

export async function analyzeForm(imageBase64, mimeType, language = "English") {
  const modelName = process.env.GEMINI_MODEL || "gemini-2.5-flash-preview-05-20";

  const model = genAI.getGenerativeModel({
    model: modelName,
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: ANALYSIS_SCHEMA,
      temperature: 0.3,
    },
  });

  const result = await model.generateContent([
    { text: buildPrompt(language) },
    {
      inlineData: {
        data: imageBase64,
        mimeType: mimeType,
      },
    },
  ]);

  const text = result.response.text();
  return JSON.parse(text);
}
