"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

import { IngredientCard } from "@/components/ingredients/ingredient-card";
import { Button } from "@/components/ui/button";
import type { Ingredient } from "@/lib/types/mealdb";

interface IngredientListProps {
  ingredients: Ingredient[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 },
};

const INGREDIENTS_PER_BATCH = 9;

export function IngredientList({ ingredients }: IngredientListProps) {
  const [visibleCount, setVisibleCount] = useState(INGREDIENTS_PER_BATCH);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const visibleIngredients = useMemo(
    () => ingredients.slice(0, visibleCount),
    [ingredients, visibleCount],
  );
  const canLoadMore = visibleCount < ingredients.length;

  useEffect(() => {
    if (!canLoadMore || typeof window === "undefined" || !window.IntersectionObserver) {
      return;
    }

    const node = sentinelRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const firstEntry = entries[0];

        if (!firstEntry?.isIntersecting) {
          return;
        }

        setVisibleCount((current) => Math.min(current + INGREDIENTS_PER_BATCH, ingredients.length));
      },
      {
        rootMargin: "260px 0px",
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [canLoadMore, ingredients.length]);

  return (
    <>
      <motion.div
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {visibleIngredients.map((ingredient, index) => (
          <motion.div key={ingredient.idIngredient} variants={itemVariants}>
            <IngredientCard ingredient={ingredient} index={index} />
          </motion.div>
        ))}
      </motion.div>

      {ingredients.length > INGREDIENTS_PER_BATCH ? (
        <div className="mt-7 flex flex-col items-center gap-3">
          <p className="text-sm text-muted-foreground">
            Showing {visibleIngredients.length} of {ingredients.length} ingredients
          </p>
          {canLoadMore ? (
            <Button
              onClick={() =>
                setVisibleCount((current) => Math.min(current + INGREDIENTS_PER_BATCH, ingredients.length))
              }
              className="rounded-full px-6"
            >
              Load More
            </Button>
          ) : null}
          <div ref={sentinelRef} className="h-1 w-full" aria-hidden />
        </div>
      ) : null}
    </>
  );
}
