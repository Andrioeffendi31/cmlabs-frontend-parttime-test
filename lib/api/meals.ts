import { mealDbClient } from "@/lib/api/client";
import type { Ingredient, MealDetail, MealDetailApi, MealSummary, RecipeItem } from "@/lib/types/mealdb";

const youtubeEmbedBaseUrl = process.env.NEXT_PUBLIC_YOUTUBE_EMBED_BASE_URL?.replace(/\/+$/, "");

if (!youtubeEmbedBaseUrl) {
  throw new Error("Missing environment variable: NEXT_PUBLIC_YOUTUBE_EMBED_BASE_URL");
}

interface IngredientsResponse {
  meals: Ingredient[] | null;
}

interface MealsByIngredientResponse {
  meals: MealSummary[] | null;
}

interface MealDetailResponse {
  meals: MealDetailApi[] | null;
}

function toYoutubeEmbedUrl(url: string | null): string | null {
  if (!url) {
    return null;
  }

  const patterns = [
    /v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /embed\/([a-zA-Z0-9_-]{11})/,
  ];

  const matched = patterns.map((pattern) => url.match(pattern)).find(Boolean);
  const videoId = matched?.[1];

  return videoId ? `${youtubeEmbedBaseUrl}/${videoId}` : null;
}

function extractRecipeItems(meal: MealDetailApi): RecipeItem[] {
  const entries: RecipeItem[] = [];

  for (let index = 1; index <= 20; index += 1) {
    const ingredient = meal[`strIngredient${index}`]?.trim() ?? "";
    const measure = meal[`strMeasure${index}`]?.trim() ?? "";

    if (ingredient) {
      entries.push({
        ingredient,
        measure,
      });
    }
  }

  return entries;
}

function normalizeMealDetail(meal: MealDetailApi): MealDetail {
  return {
    idMeal: meal.idMeal,
    strMeal: meal.strMeal,
    strCategory: meal.strCategory,
    strArea: meal.strArea,
    strInstructions: meal.strInstructions,
    strMealThumb: meal.strMealThumb,
    strYoutube: meal.strYoutube,
    youtubeEmbedUrl: toYoutubeEmbedUrl(meal.strYoutube),
    strTags: meal.strTags
      ? meal.strTags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
      : [],
    recipe: extractRecipeItems(meal),
  };
}

export async function fetchIngredients() {
  const { data } = await mealDbClient.get<IngredientsResponse>("/list.php", {
    params: {
      i: "list",
    },
  });

  return data.meals ?? [];
}

export async function fetchMealsByIngredient(ingredient: string) {
  const { data } = await mealDbClient.get<MealsByIngredientResponse>("/filter.php", {
    params: {
      i: ingredient,
    },
  });

  return data.meals ?? [];
}

export async function fetchMealDetail(id: string) {
  const { data } = await mealDbClient.get<MealDetailResponse>("/lookup.php", {
    params: {
      i: id,
    },
  });

  if (!data.meals?.[0]) {
    return null;
  }

  return normalizeMealDetail(data.meals[0]);
}
