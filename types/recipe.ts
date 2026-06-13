export const skillLevels = ["Beginner", "Intermediate", "Advanced"] as const;

export const dietaryRestrictionOptions = [
  "Vegan",
  "Vegetarian",
  "Gluten-Free",
  "Keto",
  "Dairy-Free"
] as const;

export type SkillLevel = (typeof skillLevels)[number];
export type DietaryRestriction = (typeof dietaryRestrictionOptions)[number];

export type RecipeGenerationInput = {
  ingredients: string;
  skillLevel: SkillLevel;
  restrictions: DietaryRestriction[];
};

export type RecipeGenerationResponse = {
  recipe: string;
};
