import Hero from "@/components/Hero";
import IngredientForm from "@/components/IngredientForm";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-cream text-ink">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(255,196,58,0.32),transparent_34%),radial-gradient(circle_at_80%_10%,rgba(69,185,86,0.22),transparent_28%),linear-gradient(135deg,#fffaf1_0%,#fff2d6_46%,#f5ead9_100%)]" />
      <div className="fixed left-1/2 top-16 -z-10 h-64 w-64 rounded-full bg-saffron-300/20 blur-3xl" />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <Hero />
        <IngredientForm />
      </div>
    </main>
  );
}
