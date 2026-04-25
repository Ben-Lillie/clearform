# ClearForm 📋

**Break down any government form into plain language — in your language.**

ClearForm uses the Gemini API's multimodal capabilities to help immigrants, elderly people, and underserved communities understand official forms. Upload or photograph any government document, and ClearForm provides a step-by-step guide in simple language.

## Features

- 📸 **Upload or photograph** any government form
- 🔍 **Automatic identification** — recognizes the form type, country, and purpose
- 📝 **Field-by-field guidance** — plain-language explanations for every field
- 🌍 **Multilingual support** — get guidance in 10+ languages
- 📱 **Mobile-friendly** — designed for people filling forms on their phones
- ⚡ **Pre-loaded examples** — try it instantly with common forms

## Gemini Integration

ClearForm is powered by the Gemini API's multimodal vision and reasoning capabilities:

- **Vision Analysis** — Gemini processes uploaded form images/photos to identify document type, structure, and individual fields
- **Structured Reasoning** — Extracts and organizes complex bureaucratic information into a clear, navigable guide
- **Multilingual Generation** — Produces complete field-by-field guidance in the user's preferred language, maintaining accuracy across translations
- **Contextual Understanding** — Provides relevant tips, common mistakes to avoid, and next steps based on its understanding of the form's purpose and requirements

## Quick Start

```bash
# Clone the repo
git clone https://github.com/bitbiscuit-io/ClearForm.git
cd clearform

# Install dependencies
npm install

# Set up your Gemini API key
cp .env.local.example .env.local
# Edit .env.local and add your key from https://aistudio.google.com/apikey

# Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/bitbiscuit-io/ClearForm&env=GEMINI_API_KEY&envDescription=Get%20your%20Gemini%20API%20key%20from%20AI%20Studio&envLink=https://aistudio.google.com/apikey)

1. Click the button above (or import from GitHub on Vercel)
2. Add your `GEMINI_API_KEY` environment variable
3. Deploy!

## Tech Stack

- **Frontend:** Next.js 15 + React 19 + Tailwind CSS 4
- **AI:** Google Gemini API (`@google/generative-ai`)
- **Icons:** Lucide React
- **Deployment:** Vercel

## License

MIT
