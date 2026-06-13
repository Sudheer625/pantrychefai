export default function Hero() {
  return (
    <section className="relative grid gap-8 rounded-[2rem] border border-white/70 bg-white/55 p-6 shadow-glow backdrop-blur md:grid-cols-[1.2fr_0.8fr] md:p-10">
      <div className="flex flex-col justify-center">
        <p className="mb-4 w-fit rounded-full border border-saffron-200 bg-white/70 px-4 py-2 text-sm font-bold uppercase tracking-[0.24em] text-saffron-800">
          AI Recipe Generator
        </p>
        <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl">
          PantryChef AI
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-700 sm:text-xl">
          Turn ingredients into delicious meals with AI.
        </p>
        <p className="mt-4 max-w-2xl text-base leading-7 text-stone-600">
          Tell PantryChef what is already in your kitchen, choose your cooking
          comfort zone, and get a practical recipe that respects your dietary
          needs.
        </p>
      </div>

      <div className="relative min-h-64 overflow-hidden rounded-[1.5rem] border border-saffron-100 bg-gradient-to-br from-white via-saffron-50 to-herb-50 p-6 shadow-card">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-saffron-300/50 blur-2xl" />
        <div className="absolute -bottom-12 left-10 h-36 w-36 rounded-full bg-herb-300/30 blur-2xl" />
        <div className="relative flex h-full flex-col justify-between gap-8">
          <div className="animate-float rounded-3xl bg-ink p-5 text-cream shadow-card">
            <p className="text-sm uppercase tracking-[0.24em] text-saffron-200">
              Today&apos;s pantry
            </p>
            <p className="mt-3 font-display text-3xl font-black">
              Chicken. Rice. Garlic. Broccoli.
            </p>
          </div>
          <div className="ml-auto w-4/5 rounded-3xl border border-white/80 bg-white/75 p-5 backdrop-blur">
            <p className="text-sm font-bold text-herb-700">AI suggestion</p>
            <p className="mt-2 text-stone-700">
              A savory skillet bowl with crisp broccoli, garlicky rice, and a
              bright chef&apos;s tip at the end.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
