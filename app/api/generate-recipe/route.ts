import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type GenerateRecipeRequest = {
  dessertType?: string;
  ingredients?: string;
  dietaryNotes?: string;
  language?: "es" | "en";
};

const MODEL = process.env.OPENAI_MODEL ?? "gpt-4.1-mini";

function cleanText(value: string | undefined, maxLength: number): string {
  if (!value) return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "Missing OPENAI_API_KEY on server." },
      { status: 500 }
    );
  }

  let body: GenerateRecipeRequest;

  try {
    body = (await request.json()) as GenerateRecipeRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const dessertType = cleanText(body.dessertType, 100) || "dessert";
  const ingredients = cleanText(body.ingredients, 400);
  const dietaryNotes = cleanText(body.dietaryNotes, 200);
  const language = body.language === "en" ? "en" : "es";

  const systemPrompt =
    language === "en"
      ? "You are a professional pastry chef. Generate practical home-friendly dessert recipes."
      : "Eres un chef pastelero profesional. Genera recetas de postres practicas para casa.";

  const userPrompt =
    language === "en"
      ? `Create one ${dessertType} recipe. Preferred ingredients: ${ingredients || "none specified"}. Dietary notes: ${dietaryNotes || "none"}.`
      : `Crea una receta de ${dessertType}. Ingredientes preferidos: ${ingredients || "no especificados"}. Notas dieteticas: ${dietaryNotes || "ninguna"}.`;

  const schema = {
    name: "dessert_recipe",
    strict: true,
    schema: {
      type: "object",
      additionalProperties: false,
      properties: {
        title: { type: "string" },
        time: { type: "string" },
        servings: { type: "string" },
        ingredients: {
          type: "array",
          items: { type: "string" },
          minItems: 4,
          maxItems: 15,
        },
        instructions: {
          type: "array",
          items: { type: "string" },
          minItems: 3,
          maxItems: 10,
        },
        categories: {
          type: "array",
          items: { type: "string" },
          minItems: 1,
          maxItems: 5,
        },
      },
      required: [
        "title",
        "time",
        "servings",
        "ingredients",
        "instructions",
        "categories",
      ],
    },
  };

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.7,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        response_format: {
          type: "json_schema",
          json_schema: schema,
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: "OpenAI request failed.", details: errorText },
        { status: 502 }
      );
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };

    const raw = data.choices?.[0]?.message?.content;
    if (!raw) {
      return NextResponse.json(
        { error: "Model returned an empty response." },
        { status: 502 }
      );
    }

    const recipe = JSON.parse(raw);
    return NextResponse.json(recipe, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to generate recipe.",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
