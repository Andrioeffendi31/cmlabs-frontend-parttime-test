import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import type { MealDetail } from "@/lib/types/mealdb";

interface MealHeroProps {
  meal: MealDetail;
}

export function MealHero({ meal }: MealHeroProps) {
  return (
    <section className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
      <div className="relative min-h-[340px] overflow-hidden rounded-[1.8rem] border border-border bg-card">
        <Image
          src={meal.strMealThumb}
          alt={meal.strMeal}
          fill
          sizes="(max-width: 1024px) 100vw, 52vw"
          className="object-cover object-center"
          priority
        />
      </div>

      <div className="paper-panel rounded-[1.8rem] border border-border p-6 sm:p-7">
        <div className="flex flex-wrap gap-2">
          {meal.strCategory ? (
            <Badge className="rounded-full border border-primary/30 bg-primary/15 px-3 text-primary">{meal.strCategory}</Badge>
          ) : null}
          {meal.strArea ? (
            <Badge className="rounded-full border border-foreground/20 bg-secondary px-3 text-foreground">{meal.strArea}</Badge>
          ) : null}
          {meal.strTags.map((tag) => (
            <Badge key={tag} variant="secondary" className="rounded-full px-3">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="mt-5 text-5xl leading-[0.84] tracking-tight sm:text-6xl">{meal.strMeal}</h1>

        <p className="mt-5 max-w-xl text-sm text-muted-foreground sm:text-base">
          Step-by-step cooking instructions, detailed ingredient measurements, and a video tutorial if available.
        </p>
      </div>
    </section>
  );
}
