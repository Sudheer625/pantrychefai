"use client";

import { useState } from "react";

import LoadingSpinner from "@/components/LoadingSpinner";
import RecipeCard from "@/components/RecipeCard";
import {
  dietaryRestrictionOptions,
  skillLevels,
  type DietaryRestriction,
  type RecipeGenerationResponse,
  type SkillLevel
} from "@/types/recipe";

export default function IngredientForm() {
  const [ingredients, setIngredients] = useState("");
  const [skillLevel, setSkillLevel] = useState<SkillLevel>("Beginner");
  const [restrictions, setRestrictions] = useState<DietaryRestriction[]>([]);
  const [recipe, setRecipe] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const canSubmit = ingredients.trim().length > 0 && !isLoading;

  function toggleRestriction(restriction: DietaryRestriction) {
    setRestrictions((current) =>
      current.includes(restriction)
        ? current.filter((item) => item !== restriction)
        : [...current, restriction]
    );
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    setIsLoading(true);
    setError("");
    setRecipe("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ingredients,
          skillLevel,
          restrictions
        })
      });

      const data = (await response.json()) as
        | RecipeGenerationResponse
        | { error?: string };

      if (!response.ok || !("recipe" in data)) {
        throw new Error("Unable to generate recipe. Please try again.");
      }

      setRecipe(data.recipe);
    } catch {
      setError("Unable to generate recipe. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <form
        onSubmit={handleSubmit}
        className="rounded-[2rem] border border-white/75 bg-white/80 p-5 shadow-card backdrop-blur sm:p-8"
      >
        <div>
          <label
            htmlFor="ingredients"
            className="font-display text-3xl font-black text-ink"
          >
            What&apos;s in your kitchen?
          </label>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            Separate each ingredient with a comma. PantryChef will only use what
            you list, plus salt, pepper, and cooking oil.
          </p>
          <textarea
            id="ingredients"
            value={ingredients}
            onChange={(event) => setIngredients(event.target.value)}
            placeholder="Chicken breast, rice, soy sauce, broccoli, garlic"
            rows={8}
            className="mt-4 w-full resize-none rounded-3xl border border-saffron-100 bg-cream/70 p-4 leading-7 text-ink outline-none transition focus:border-saffron-400 focus:bg-white focus:ring-4 focus:ring-saffron-100"
            maxLength={1200}
            required
          />
          <div className="mt-2 flex justify-between text-xs font-semibold text-stone-500">
            <span>Comma-separated ingredients</span>
            <span>{ingredients.length}/1200</span>
          </div>
        </div>

        <div className="mt-6">
          <label
            htmlFor="skillLevel"
            className="text-sm font-extrabold uppercase tracking-[0.18em] text-stone-700"
          >
            Skill Level
          </label>
          <select
            id="skillLevel"
            value={skillLevel}
            onChange={(event) => setSkillLevel(event.target.value as SkillLevel)}
            className="mt-3 w-full rounded-2xl border border-saffron-100 bg-white px-4 py-3 font-bold text-ink outline-none transition focus:border-saffron-400 focus:ring-4 focus:ring-saffron-100"
          >
            {skillLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-extrabold uppercase tracking-[0.18em] text-stone-700">
            Dietary Restrictions
          </legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {dietaryRestrictionOptions.map((restriction) => {
              const checked = restrictions.includes(restriction);

              return (
                <label
                  key={restriction}
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 font-bold transition hover:-translate-y-0.5 hover:shadow-md ${
                    checked
                      ? "border-herb-400 bg-herb-50 text-herb-900"
                      : "border-saffron-100 bg-white text-stone-700"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleRestriction(restriction)}
                    className="h-5 w-5 rounded border-stone-300 accent-herb-600"
                  />
                  {restriction}
                </label>
              );
            })}
          </div>
        </fieldset>

        {error ? (
          <div
            role="alert"
            className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 font-semibold text-red-700"
          >
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={!canSubmit}
          className="mt-7 w-full rounded-2xl bg-ink px-6 py-4 text-base font-black text-cream shadow-card transition hover:-translate-y-0.5 hover:bg-saffron-700 focus:outline-none focus:ring-4 focus:ring-saffron-200 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500 disabled:hover:translate-y-0"
        >
          Generate Recipe
        </button>
      </form>

      <div className="min-h-[24rem]">
        {isLoading ? <LoadingSpinner /> : null}
        {!isLoading && recipe ? <RecipeCard recipe={recipe} /> : null}
        {!isLoading && !recipe ? (
          <div className="flex min-h-[24rem] items-center justify-center rounded-[2rem] border border-dashed border-saffron-200 bg-white/45 p-8 text-center backdrop-blur">
            <div>
              <p className="font-display text-3xl font-black text-ink">
                Your recipe will appear here.
              </p>
              <p className="mt-3 max-w-md leading-7 text-stone-600">
                Add your ingredients, tune the difficulty, and let the little
                chef-engine do its stovetop sorcery.
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
