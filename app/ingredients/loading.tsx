import { IngredientGridSkeleton } from "@/components/ingredients/ingredient-grid-skeleton";

export default function IngredientsLoading() {
  return (
    <div className="space-y-8">
      <div className="h-56 rounded-[2rem] border border-border/70 bg-card/70" />
      <IngredientGridSkeleton />
    </div>
  );
}
