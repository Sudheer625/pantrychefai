# PantryChef AI

PantryChef AI is a production-ready AI recipe generator built with Next.js 15, TypeScript, Tailwind CSS, and the OpenRouter API. Users enter ingredients they already have, choose a skill level, select dietary restrictions, and receive a creative markdown-formatted recipe.

## Features

- AI-generated recipes from comma-separated pantry ingredients
- Skill level selection: Beginner, Intermediate, Advanced
- Multiple dietary restriction checkboxes: Vegan, Vegetarian, Gluten-Free, Keto, Dairy-Free
- OpenRouter integration using `google/gemini-2.5-flash`
- Beautiful markdown recipe rendering
- Loading state with animation: "Cooking something amazing..."
- Friendly API error handling
- Responsive card-based design for mobile, tablet, and desktop
- Vercel-ready App Router project structure

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- React Markdown
- OpenRouter API
- Vercel deployment

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env.local` file in the project root:

```bash
OPENROUTER_API_KEY=your_api_key_here
```

An example file is included at `.env.example`.

## Running Locally

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Deployment on Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel.
3. Add `OPENROUTER_API_KEY` in Vercel Project Settings under Environment Variables.
4. Deploy the project.

Vercel will automatically detect Next.js and run the correct build command.

## Screenshots

Add screenshots of the homepage, ingredient form, loading state, and generated recipe card here after deployment or local testing.

## Project Structure

```text
app/
  page.tsx
  layout.tsx
  globals.css
  api/
    generate/
      route.ts
components/
  Hero.tsx
  IngredientForm.tsx
  LoadingSpinner.tsx
  RecipeCard.tsx
lib/
  openrouter.ts
types/
  recipe.ts
```

## Future Improvements

- Save favorite recipes
- Add cuisine style selection
- Support recipe regeneration and variations
- Add pantry history
- Export recipes as PDF
- Add image generation for plated dish previews
