"use client";

import { motion } from "framer-motion";
import { AlertCircleIcon, ArrowRightIcon, PlayIcon } from "lucide-react";
import { useMemo } from "react";

import { IngredientGridSkeleton } from "@/components/ingredients/ingredient-grid-skeleton";
import { IngredientList } from "@/components/ingredients/ingredient-list";
import { SearchIngredient } from "@/components/ingredients/search-ingredient";
import { PageTransition } from "@/components/shared/page-transition";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useIngredientsQuery } from "@/hooks/queries/use-meals-queries";
import { editorialVideo } from "@/lib/design-assets";
import { useAppStore } from "@/stores/use-app-store";

export function IngredientsView() {
  const keyword = useAppStore((state) => state.ingredientKeyword);
  const { data, isPending, isError, refetch } = useIngredientsQuery();

  const filteredIngredients = useMemo(() => {
    const source = data ?? [];
    const normalizedKeyword = keyword.toLowerCase().trim();

    if (!normalizedKeyword) {
      return source;
    }

    return source.filter((ingredient) =>
      ingredient.strIngredient.toLowerCase().includes(normalizedKeyword),
    );
  }, [data, keyword]);

  return (
    <PageTransition className="space-y-10">
      <section className="grid gap-3 lg:grid-cols-12">
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="doodle-green relative overflow-hidden rounded-[1.7rem] p-6 text-primary-foreground sm:p-7 lg:col-span-3">
          <p className="text-[1.9rem] leading-none tracking-tight">MealApp.</p>
          <div className="mt-6 space-y-3">
            <p className="text-sm uppercase tracking-[0.2em] text-primary-foreground/75">
              Ingredient Hub
            </p>
            <h1 className="text-5xl leading-[0.9] tracking-tight">
              Get your next meal idea.
            </h1>
            <p className="text-sm text-primary-foreground/85">
              Search ingredients and jump straight to rich recipe pages.
            </p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <Button className="rounded-full bg-white px-5 py-2.5 text-foreground hover:bg-white/90">
              Start Exploring
            </Button>
            <Button
              size="icon"
              className="size-10 rounded-full bg-[#f26a3d] text-white hover:bg-[#ef5d2c]">
              <ArrowRightIcon className="size-4" />
            </Button>
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
          className="relative min-h-[320px] overflow-hidden rounded-[1.7rem] border border-border lg:col-span-5">
          <video
            src={editorialVideo}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-black/65 to-transparent p-5 text-white">
            <p className="text-sm font-medium">
              Fresh recipes curated from global ingredients
            </p>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur-sm">
              <PlayIcon className="size-3" />
              Preview
            </span>
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
          className="doodle-yellow relative overflow-hidden rounded-[1.7rem] p-6 sm:p-7 lg:col-span-4">
          <p className="text-sm tracking-wide">
            Dinners | Restaurants | Food News
          </p>
          <h2 className="mt-8 text-5xl leading-[0.85] tracking-tight text-[#181514] sm:text-6xl">
            Taste the
            <br />
            best on
            <br />
            every slice.
          </h2>
          <p className="mt-4 max-w-xs text-sm text-foreground/80">
            A clean food gallery with smooth transitions and faster navigation.
          </p>
          <Button className="mt-6 rounded-full bg-background px-6 text-foreground hover:bg-background/90">
            Read Recipe
          </Button>
        </motion.article>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="space-y-1.5">
            <p className="editorial-divider text-xs font-semibold tracking-[0.16em] uppercase">
              Ingredient Collections
            </p>
            <h2 className="text-4xl leading-none tracking-tight sm:text-5xl">
              Browse Ingredients
            </h2>
            <p className="text-sm text-muted-foreground">
              {data?.length ?? 0} items available
            </p>
          </div>
          <SearchIngredient />
        </div>

        <Separator />

        {isPending ? <IngredientGridSkeleton /> : null}

        {isError ? (
          <div className="rounded-[1.7rem] border border-destructive/40 bg-destructive/10 p-8 text-center">
            <AlertCircleIcon className="mx-auto mb-3 size-8 text-destructive" />
            <p className="mb-4 font-medium">Failed to load ingredients.</p>
            <Button onClick={() => refetch()} className="rounded-full">
              Try Again
            </Button>
          </div>
        ) : null}

        {!isPending && !isError && filteredIngredients.length > 0 ? (
          <IngredientList
            key={`${keyword}-${filteredIngredients.length}`}
            ingredients={filteredIngredients}
          />
        ) : null}

        {!isPending && !isError && filteredIngredients.length === 0 ? (
          <div className="rounded-[1.7rem] border border-border bg-card p-10 text-center">
            <h3 className="text-4xl leading-none">No ingredient found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Try another keyword to match an ingredient name.
            </p>
          </div>
        ) : null}
      </section>
    </PageTransition>
  );
}
