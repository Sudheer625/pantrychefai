import type { RecipeGenerationInput } from "@/types/recipe";

const OPENROUTER_ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = "google/gemini-2.5-flash";

type OpenRouterMessageContent =
  | string
  | Array<{
      type?: string;
      text?: string;
    }>;

type OpenRouterResponse = {
  choices?: Array<{
    message?: {
      content?: OpenRouterMessageContent;
    };
  }>;
  error?: {
    message?: string;
  };
};

function buildPrompt({
  ingredients,
  skillLevel,
  restrictions
}: RecipeGenerationInput) {
  const formattedRestrictions =
    restrictions.length > 0 ? restrictions.join(", ") : "None";

  return `You are a professional chef.

Create a creative recipe using ONLY these ingredients:

${ingredients}

Skill Level:
${skillLevel}

Dietary Restrictions:
${formattedRestrictions}

Assume only salt, pepper, and cooking oil are additionally available.

Requirements:
- Use only provided ingredients
- Respect all dietary restrictions strictly
- Create a catchy recipe title
- Include prep time
- Include cook time
- Include servings
- Include ingredient list
- Include numbered cooking steps
- Include a cooking tip

Return markdown format.`;
}

function normalizeMessageContent(content: OpenRouterMessageContent | undefined) {
  if (typeof content === "string") {
    return content.trim();
  }

  if (Array.isArray(content)) {
    return content
      .map((part) => part.text)
      .filter(Boolean)
      .join("\n")
      .trim();
  }

  return "";
}

export async function generateRecipe(input: RecipeGenerationInput) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not configured.");
  }

  const response = await fetch(OPENROUTER_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        {
          role: "user",
          content: buildPrompt(input)
        }
      ],
      temperature: 0.85,
      max_tokens: 1800
    })
  });

  const data = (await response.json()) as OpenRouterResponse;

  if (!response.ok) {
    throw new Error(data.error?.message ?? "OpenRouter request failed.");
  }

  const recipe = normalizeMessageContent(data.choices?.[0]?.message?.content);

  if (!recipe) {
    throw new Error("OpenRouter returned an empty recipe.");
  }

  return recipe;
}
