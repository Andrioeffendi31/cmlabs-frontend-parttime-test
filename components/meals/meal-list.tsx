"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

import { MealCard } from "@/components/meals/meal-card";
import { Button } from "@/components/ui/button";
import type { MealSummary } from "@/lib/types/mealdb";

interface MealListProps {
  meals: MealSummary[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1 },
};

const MEALS_PER_BATCH = 9;

export function MealList({ meals }: MealListProps) {
  const [visibleCount, setVisibleCount] = useState(MEALS_PER_BATCH);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const visibleMeals = useMemo(() => meals.slice(0, visibleCount), [meals, visibleCount]);
  const canLoadMore = visibleCount < meals.length;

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

        setVisibleCount((current) => Math.min(current + MEALS_PER_BATCH, meals.length));
      },
      {
        rootMargin: "260px 0px",
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [canLoadMore, meals.length]);

  return (
    <>
      <motion.div
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {visibleMeals.map((meal) => (
          <motion.div key={meal.idMeal} variants={itemVariants}>
            <MealCard meal={meal} />
          </motion.div>
        ))}
      </motion.div>

      {meals.length > MEALS_PER_BATCH ? (
        <div className="mt-7 flex flex-col items-center gap-3">
          <p className="text-sm text-muted-foreground">
            Showing {visibleMeals.length} of {meals.length} meals
          </p>
          {canLoadMore ? (
            <Button
              onClick={() => setVisibleCount((current) => Math.min(current + MEALS_PER_BATCH, meals.length))}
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
