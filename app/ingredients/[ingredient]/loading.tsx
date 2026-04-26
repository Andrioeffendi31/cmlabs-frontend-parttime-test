import { MealGridSkeleton } from "@/components/meals/meal-grid-skeleton";

export default function IngredientDetailLoading() {
  return (
    <div className="space-y-6">
      <div className="h-10 w-2/3 rounded-xl bg-muted" />
      <MealGridSkeleton />
    </div>
  );
}
