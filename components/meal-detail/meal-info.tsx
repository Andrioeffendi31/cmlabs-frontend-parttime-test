import type { MealDetail } from "@/lib/types/mealdb";

interface MealInfoProps {
  meal: MealDetail;
}

export function MealInfo({ meal }: MealInfoProps) {
  const paragraphs = meal.strInstructions
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <section className="paper-panel rounded-[1.7rem] border border-border p-6 sm:p-7">
      <h2 className="text-5xl leading-none tracking-tight">Instructions</h2>
      <div className="mt-5 space-y-4 text-sm leading-7 text-foreground/85 sm:text-base">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
