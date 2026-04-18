# Macros Detector — Claude Code Guide

## Project Overview

**Macros Detector** is a Next.js web app where users upload a photo of their meal and receive a full nutritional breakdown — macros (calories, protein, carbs, fat) and micronutrients (vitamins, minerals like iron, calcium, etc.) — powered by the OpenAI GPT-4o Vision API.

---

## Tech Stack

| Layer      | Choice                        |
|------------|-------------------------------|
| Framework  | Next.js (App Router, JS only) |
| Styling    | Tailwind CSS                  |
| AI         | OpenAI API (GPT-4o Vision)    |
| Language   | JavaScript (no TypeScript)    |

---

## Folder & File Structure

```
macros-detector/
├── CLAUDE.md                        # ← You are here
│
├── design-tips/
│   └── home-screen.md               # UI/UX design spec for the home page
│
├── app/
│   ├── layout.js                    # Root layout (fonts, metadata)
│   ├── page.js                      # Home page — upload + results UI
│   ├── globals.css                  # Tailwind base + custom CSS vars
│   │
│   └── api/
│       └── analyze/
│           └── route.js             # POST handler → calls OpenAI Vision API
│
├── components/
│   ├── UploadZone.js                # Drag-and-drop / click-to-upload box
│   ├── ProcessingSpinner.js         # Animated loading state
│   ├── MacrosCard.js                # Primary macros display (calories, protein, carbs, fat)
│   └── MicronutrientsTable.js       # Vitamins & minerals breakdown
│
├── lib/
│   └── openai.js                    # OpenAI client setup + analyze() helper
│
├── public/
│   └── (static assets if any)
│
├── .env.local                       # OPENAI_API_KEY (never commit this)
├── next.config.js
├── tailwind.config.js
└── package.json
```

---

## Environment Variables

```bash
# .env.local
OPENAI_API_KEY=sk-...
```

---

## Core Logic Flow

```
User uploads image
      ↓
UploadZone (client component)
      ↓
POST /api/analyze  (multipart or base64)
      ↓
lib/openai.js  →  GPT-4o vision call
      ↓
Returns structured JSON: { macros, micronutrients }
      ↓
MacrosCard + MicronutrientsTable render results
```

---

## API Route — `/app/api/analyze/route.js`

- Accepts a `POST` request with `FormData` containing the image file
- Converts the image to base64
- Sends to OpenAI with a structured prompt requesting JSON output
- Returns `{ macros, micronutrients }` as JSON

### Prompt Pattern

```
You are a nutrition expert. Analyze this meal photo and return ONLY a JSON object in this exact format:
{
  "foods_detected": ["..."],
  "macros": {
    "calories": 0,
    "protein_g": 0,
    "carbs_g": 0,
    "fat_g": 0,
    "fiber_g": 0
  },
  "micronutrients": {
    "vitamin_a_mcg": 0,
    "vitamin_c_mg": 0,
    "vitamin_d_mcg": 0,
    "iron_mg": 0,
    "calcium_mg": 0,
    "potassium_mg": 0,
    "sodium_mg": 0
  },
  "confidence": "low|medium|high",
  "note": "optional caveat about portion estimation"
}
No explanation. No markdown. Pure JSON only.
```

---

## OpenAI Model

Use **`gpt-4o`** for best vision accuracy.
Use **`gpt-4o-mini`** as a cheaper fallback during development.

---

## Key Implementation Notes

1. **Image handling**: Convert uploaded file to base64 in the API route before sending to OpenAI. Do not rely on URLs.
2. **JSON safety**: Always wrap `JSON.parse()` in try/catch. Strip any accidental markdown fences from the response before parsing.
3. **Loading state**: Show `ProcessingSpinner` immediately on upload; hide it once the API responds.
4. **Error handling**: If OpenAI fails or returns unparseable output, show a friendly error — "Couldn't read this meal, try a clearer photo."
5. **No TypeScript**: Keep all files as `.js`. Do not add type annotations.
6. **Tailwind only**: Do not introduce external component libraries (no shadcn, no MUI). Custom components only.

---

## Design Reference

See `design-tips/home-screen.md` for the full visual spec, layout behavior, and UI interaction details.