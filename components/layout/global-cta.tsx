import Link from "next/link";

export function GlobalCta() {
  return (
    <section className="doodle-green relative overflow-hidden rounded-[1.8rem] border border-border/60 px-6 py-10 text-primary-foreground sm:px-10 sm:py-12">
      <div className="absolute inset-0 bg-linear-to-r from-black/10 to-transparent" />
      <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="space-y-3">
          <p className="text-sm font-semibold tracking-[0.16em] uppercase text-primary-foreground/80">Taste A Bite</p>
          <h2 className="max-w-3xl text-5xl leading-[0.85] tracking-tight sm:text-6xl">
            Fuel your appetite,
            <br />
            discover your next favorite meal.
          </h2>
          <p className="max-w-2xl text-sm text-primary-foreground/85 sm:text-base">
            Explore ingredients, browse meal galleries, and jump into full recipe details with smooth transitions.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/ingredients"
            className="rounded-full bg-white px-6 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/90"
          >
            Explore Ingredients
          </Link>
          <Link
            href="/ingredients/Chicken"
            className="rounded-full bg-[#f26a3d] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#e75f31]"
          >
            Browse Foods
          </Link>
        </div>
      </div>
    </section>
  );
}
