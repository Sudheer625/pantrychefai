export default function LoadingSpinner() {
  return (
    <div className="rounded-[1.5rem] border border-saffron-200 bg-white/75 p-6 shadow-card backdrop-blur">
      <div className="flex items-center gap-4">
        <div className="relative h-12 w-12 shrink-0 rounded-full border-4 border-saffron-100 border-t-saffron-500 animate-spin" />
        <div>
          <p className="font-display text-2xl font-black text-ink">
            Cooking something amazing...
          </p>
          <div className="relative mt-3 h-2 w-56 max-w-full overflow-hidden rounded-full bg-saffron-100">
            <div className="absolute inset-y-0 left-0 w-1/2 animate-shimmer rounded-full bg-gradient-to-r from-transparent via-saffron-400 to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}
