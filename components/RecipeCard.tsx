"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type RecipeCardProps = {
  recipe: string;
};

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="rounded-[2rem] border border-white/75 bg-white/85 p-6 shadow-card backdrop-blur sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-herb-100 text-xl">
          <span aria-hidden="true">🍽</span>
        </span>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-herb-700">
            Generated Recipe
          </p>
          <p className="text-sm text-stone-500">
            Markdown rendered into a chef-ready card
          </p>
        </div>
      </div>

      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="mb-5 font-display text-4xl font-black leading-tight text-ink sm:text-5xl">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="mb-3 mt-7 border-b border-saffron-100 pb-2 font-display text-2xl font-black text-ink">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="mb-2 mt-5 text-xl font-extrabold text-ink">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="my-3 leading-7 text-stone-700">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="my-4 grid gap-2 text-stone-700 sm:grid-cols-2">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="my-4 space-y-3 pl-5 text-stone-700">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="rounded-2xl border border-saffron-100 bg-saffron-50/60 px-4 py-3 leading-7 marker:font-bold marker:text-saffron-700">
              {children}
            </li>
          ),
          strong: ({ children }) => (
            <strong className="font-extrabold text-ink">{children}</strong>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-5 rounded-3xl border-l-4 border-herb-500 bg-herb-50 p-5 text-herb-900">
              {children}
            </blockquote>
          )
        }}
      >
        {recipe}
      </ReactMarkdown>
    </article>
  );
}
