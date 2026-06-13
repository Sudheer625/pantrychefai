import { NextResponse } from "next/server";

import { generateRecipe } from "@/lib/openrouter";
import {
  dietaryRestrictionOptions,
  skillLevels,
  type DietaryRestriction,
  type RecipeGenerationInput,
  type SkillLevel
} from "@/types/recipe";

export const runtime = "nodejs";

function isSkillLevel(value: unknown): value is SkillLevel {
  return typeof value === "string" && skillLevels.includes(value as SkillLevel);
}

function isRestriction(value: unknown): value is DietaryRestriction {
  return (
    typeof value === "string" &&
    dietaryRestrictionOptions.includes(value as DietaryRestriction)
  );
}

function validatePayload(payload: unknown): RecipeGenerationInput {
  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid request body.");
  }

  const body = payload as Partial<RecipeGenerationInput>;
  const ingredients = typeof body.ingredients === "string" ? body.ingredients : "";
  const restrictions = Array.isArray(body.restrictions) ? body.restrictions : [];

  if (!ingredients.trim()) {
    throw new Error("Ingredients are required.");
  }

  if (ingredients.length > 1200) {
    throw new Error("Ingredients list is too long.");
  }

  if (!isSkillLevel(body.skillLevel)) {
    throw new Error("Skill level is invalid.");
  }

  if (!restrictions.every(isRestriction)) {
    throw new Error("Dietary restrictions are invalid.");
  }

  return {
    ingredients: ingredients.trim(),
    skillLevel: body.skillLevel,
    restrictions
  };
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as unknown;
    const input = validatePayload(payload);
    const recipe = await generateRecipe(input);

    return NextResponse.json({ recipe });
  } catch (error) {
    console.error("Recipe generation failed:", error);

    return NextResponse.json(
      { error: "Unable to generate recipe. Please try again." },
      { status: 500 }
    );
  }
}
