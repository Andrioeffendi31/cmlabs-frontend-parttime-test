"use client";

import { motion } from "framer-motion";
import { AlertCircleIcon } from "lucide-react";
import { useEffect, useMemo } from "react";

import { MealGridSkeleton } from "@/components/meals/meal-grid-skeleton";
import { MealList } from "@/components/meals/meal-list";
import { SearchMeal } from "@/components/meals/search-meal";
import { PageTransition } from "@/components/shared/page-transition";
import { RouteBreadcrumb } from "@/components/shared/route-breadcrumb";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useMealsByIngredientQuery } from "@/hooks/queries/use-meals-queries";
import { editorialVideo } from "@/lib/design-assets";
import { useAppStore } from "@/stores/use-app-store";

interface IngredientMealsViewProps {
  ingredient: string;
}

export function IngredientMealsView({ ingredient }: IngredientMealsViewProps) {
  const mealKeyword = useAppStore((state) => state.mealKeyword);
  const setMealKeyword = useAppStore((state) => state.setMealKeyword);
  const { data, isPending, isError, refetch } = useMealsByIngredientQuery(ingredient);

  useEffect(() => {
    setMealKeyword("");
  }, [ingredient, setMealKeyword]);

  const filteredMeals = useMemo(() => {
    const source = data ?? [];
    const normalizedKeyword = mealKeyword.toLowerCase().trim();

    if (!normalizedKeyword) {
      return source;
    }

    return source.filter((meal) => meal.strMeal.toLowerCase().includes(normalizedKeyword));
  }, [data, mealKeyword]);

  return (
    <PageTransition className="space-y-9">
      <RouteBreadcrumb
        items={[
          { label: "Ingredients", href: "/ingredients" },
          { label: ingredient },
        ]}
      />

      <section className="grid gap-4 lg:grid-cols-12">
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="paper-panel rounded-[1.7rem] border border-border p-6 lg:col-span-7"
        >
          <p className="editorial-divider text-xs font-semibold tracking-[0.14em] uppercase">Meals by Ingredient</p>
          <h1 className="mt-4 text-5xl leading-[0.82] tracking-tight sm:text-6xl">{ingredient} Meals</h1>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
            Discover dishes made with {ingredient}. Card layouts are optimized for visual scanning and fast drill-down.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Button className="rounded-full bg-primary px-5 hover:bg-primary/90">Taste the Magic</Button>
            <Button variant="outline" className="rounded-full border-border bg-card">
              {data?.length ?? 0} recipes
            </Button>
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.08 }}
          className="relative min-h-[260px] overflow-hidden rounded-[1.7rem] border border-border lg:col-span-5"
        >
          <video
            src={editorialVideo}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/25 to-transparent" />
          <div className="absolute inset-x-5 bottom-5 text-white">
            <p className="text-xs tracking-[0.16em] uppercase text-white/80">Selected Ingredient</p>
            <p className="mt-1 text-4xl leading-none">{ingredient}</p>
          </div>
        </motion.article>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm text-muted-foreground">{data?.length ?? 0} meals available</p>
            <h2 className="mt-1 text-4xl leading-none tracking-tight">Gallery</h2>
          </div>
          <SearchMeal key={ingredient} />
        </div>

        <Separator />

        {isPending ? <MealGridSkeleton /> : null}

        {isError ? (
          <div className="rounded-[1.7rem] border border-destructive/40 bg-destructive/10 p-8 text-center">
            <AlertCircleIcon className="mx-auto mb-3 size-8 text-destructive" />
            <p className="mb-4 font-medium">Failed to load meals for this ingredient.</p>
            <Button onClick={() => refetch()} className="rounded-full">
              Try Again
            </Button>
          </div>
        ) : null}

        {!isPending && !isError && filteredMeals.length > 0 ? (
          <MealList
            key={`${ingredient}-${mealKeyword}-${filteredMeals.length}`}
            meals={filteredMeals}
          />
        ) : null}

        {!isPending && !isError && filteredMeals.length === 0 ? (
          <div className="rounded-[1.7rem] border border-border bg-card p-10 text-center">
            <h3 className="text-4xl leading-none">No meals found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {mealKeyword
                ? `No meal title contains "${mealKeyword}".`
                : `No meal data is available for ${ingredient}.`}
            </p>
          </div>
        ) : null}
      </section>
    </PageTransition>
  );
}
