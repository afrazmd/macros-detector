import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const PROMPT = `You are a nutrition expert. Analyze this meal photo and return ONLY a JSON object in this exact format:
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
  "foods_breakdown": [
    {
      "food": "food name",
      "macros": {
        "calories": 0,
        "protein_g": 0,
        "carbs_g": 0,
        "fat_g": 0,
        "fiber_g": 0
      }
    }
  ],
  "confidence": "low|medium|high",
  "note": "optional caveat about portion estimation"
}
No explanation. No markdown. Pure JSON only.`;

export async function analyze(base64Image, mimeType) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: PROMPT },
          {
            type: 'image_url',
            image_url: {
              url: `data:${mimeType};base64,${base64Image}`,
              detail: 'high',
            },
          },
        ],
      },
    ],
    max_tokens: 1200,
  });

  const raw = response.choices[0].message.content;
  // Strip accidental markdown fences before parsing
  const cleaned = raw.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
  return JSON.parse(cleaned);
}
