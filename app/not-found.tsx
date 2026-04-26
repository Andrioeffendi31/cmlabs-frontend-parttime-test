import Link from "next/link";

export default function NotFound() {
  return (
    <section className="paper-panel rounded-[1.8rem] border border-border px-6 py-14 text-center sm:px-10">
      <p className="text-sm font-semibold tracking-[0.16em] uppercase text-primary">404</p>
      <h1 className="mt-4 text-6xl leading-[0.85] tracking-tight sm:text-7xl">Page Not Found</h1>
      <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
        The page you are looking for does not exist or may have been moved. Let&apos;s get you back to the meal gallery.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
        >
          Go Home
        </Link>
        <Link
          href="/ingredients"
          className="rounded-full border border-border bg-card px-6 py-2.5 text-sm font-medium transition hover:border-primary/60 hover:text-primary"
        >
          Browse Ingredients
        </Link>
      </div>
    </section>
  );
}
