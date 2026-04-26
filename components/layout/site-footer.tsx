import Link from "next/link";

const footerLinks = {
  quickMenu: [
    { label: "Home", href: "/" },
    { label: "Foods", href: "/ingredients/Chicken" },
    { label: "Ingredients", href: "/ingredients" },
    { label: "Local Culinary", href: "/ingredients/Seafood" },
  ],
  help: [
    { label: "Order", href: "/ingredients" },
    { label: "Payment", href: "/ingredients" },
    { label: "Track Recipe", href: "/ingredients" },
    { label: "Privacy", href: "/ingredients" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="mt-8 border-t border-border bg-card/60 px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-4">
        <div>
          <p className="text-[2rem] leading-none tracking-tight text-primary">MealApp.</p>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground sm:text-base">
            Enjoy your favorite meals with modern UI and rich recipe exploration.
          </p>
        </div>

        <div>
          <h3 className="text-2xl leading-none">Visit Us</h3>
          <p className="mt-4 text-sm text-muted-foreground">30 Samellene, United Kingdom</p>
          <p className="mt-2 text-sm"><span className="font-semibold">Open:</span> 08 AM - 09 PM</p>
        </div>

        <div>
          <h3 className="text-2xl leading-none">Quick Menu</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {footerLinks.quickMenu.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-2xl leading-none">Help Centre</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {footerLinks.help.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="transition hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
