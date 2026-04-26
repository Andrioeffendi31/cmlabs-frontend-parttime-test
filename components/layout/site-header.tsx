"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const navItems = [
  {
    href: "/",
    label: "Home",
    isActive: (pathname: string) => pathname === "/",
  },
  {
    href: "/ingredients/Chicken",
    label: "Foods",
    isActive: (pathname: string) =>
      pathname.startsWith("/meals/") || pathname === "/ingredients/Chicken",
  },
  {
    href: "/ingredients",
    label: "Ingredients",
    isActive: (pathname: string) => pathname === "/ingredients",
  },
  {
    href: "/ingredients/Seafood",
    label: "Local Culinary",
    isActive: (pathname: string) => pathname === "/ingredients/Seafood",
  },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    if (!isMobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
          <Link href="/" className="flex items-end gap-1 text-[2rem] leading-none">
            <span className="font-heading tracking-tight text-primary">MealApp</span>
            <span className="mb-1 size-1.5 rounded-full bg-[#f26a3d]" />
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:border-primary/50 hover:text-primary sm:hidden"
            aria-label="Open navigation"
          >
            <MenuIcon className="size-5" />
          </button>

          <nav className="hidden items-center gap-1.5 text-sm sm:flex">
            {navItems.map((item) => {
              const isActive = item.isActive(pathname);

              return (
                <motion.div key={item.href} whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href={item.href}
                    className={cn(
                      "block rounded-full border px-3.5 py-1.5 text-center transition",
                      isActive
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary/50 hover:text-primary",
                    )}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {isMobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] sm:hidden"
          >
            <div
              className="absolute inset-0 bg-background/40 backdrop-blur-xl"
              onClick={() => setIsMobileOpen(false)}
            />

            <motion.nav
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative flex h-full flex-col bg-background/92 px-6 py-5"
            >
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  onClick={() => setIsMobileOpen(false)}
                  className="flex items-end gap-1 text-[2rem] leading-none"
                >
                  <span className="font-heading tracking-tight text-primary">MealApp</span>
                  <span className="mb-1 size-1.5 rounded-full bg-[#f26a3d]" />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:border-primary/50 hover:text-primary"
                  aria-label="Close navigation"
                >
                  <XIcon className="size-5" />
                </button>
              </div>

              <div className="mt-10 flex flex-1 flex-col justify-center gap-3">
                {navItems.map((item) => {
                  const isActive = item.isActive(pathname);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={cn(
                        "rounded-2xl border px-5 py-4 text-3xl leading-none tracking-tight transition",
                        isActive
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card/80 text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
