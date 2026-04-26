export interface Ingredient {
  idIngredient: string;
  strIngredient: string;
  strDescription: string | null;
  strType: string | null;
}

export interface MealSummary {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

export type MealDetailApi = Record<string, string | null> & {
  idMeal: string;
  strMeal: string;
  strMealAlternate?: string | null;
  strCategory: string | null;
  strArea: string | null;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
};

export interface RecipeItem {
  ingredient: string;
  measure: string;
}

export interface MealDetail {
  idMeal: string;
  strMeal: string;
  strCategory: string | null;
  strArea: string | null;
  strInstructions: string;
  strMealThumb: string;
  strTags: string[];
  strYoutube: string | null;
  youtubeEmbedUrl: string | null;
  recipe: RecipeItem[];
}
