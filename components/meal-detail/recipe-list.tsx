import type { RecipeItem } from "@/lib/types/mealdb";

interface RecipeListProps {
  recipe: RecipeItem[];
}

export function RecipeList({ recipe }: RecipeListProps) {
  return (
    <section className="paper-panel rounded-[1.7rem] border border-border p-6">
      <h2 className="text-4xl leading-none tracking-tight">Recipe</h2>
      <ul className="mt-4 space-y-2.5 text-sm text-foreground/90 sm:text-base">
        {recipe.map((item) => (
          <li key={`${item.ingredient}-${item.measure}`} className="flex items-start gap-2.5">
            <span className="mt-2 size-1.5 rounded-full bg-primary" />
            <span>
              <span className="font-semibold">{item.measure || "To taste"}</span>{" "}
              {item.ingredient}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
