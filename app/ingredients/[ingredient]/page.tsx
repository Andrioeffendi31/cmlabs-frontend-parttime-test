import type { Metadata } from "next";

import { IngredientMealsView } from "@/components/meals/ingredient-meals-view";
import { fetchMealsByIngredient } from "@/lib/api/meals";

interface IngredientDetailPageProps {
  params: Promise<{ ingredient: string }>;
}

function formatIngredientParam(value: string) {
  return decodeURIComponent(value);
}

export async function generateMetadata({ params }: IngredientDetailPageProps): Promise<Metadata> {
  const { ingredient } = await params;
  const decodedIngredient = formatIngredientParam(ingredient);
  const normalizedIngredient = decodedIngredient.toLowerCase();
  const meals = await fetchMealsByIngredient(decodedIngredient);

  const isFoodsPage = normalizedIngredient === "chicken";
  const isLocalCulinaryPage = normalizedIngredient === "seafood";

  const title = isFoodsPage
    ? "Foods"
    : isLocalCulinaryPage
      ? "Local Culinary"
      : `${decodedIngredient} Meals`;

  const description = isFoodsPage
    ? "Discover the Foods page in MealApp with curated meal collections and visual recipe cards."
    : isLocalCulinaryPage
      ? "Explore Local Culinary in MealApp with seafood-inspired dishes and complete cooking details."
      : `Explore ${meals.length} meal ideas using ${decodedIngredient} and open complete recipe details in MealApp.`;

  const canonicalPath = `/ingredients/${encodeURIComponent(decodedIngredient)}`;
  const image = isFoodsPage || isLocalCulinaryPage
    ? "/photos/pexels-shvetsa-12673629.jpg"
    : meals[0]?.strMealThumb ?? "/photos/pexels-shvetsa-12673629.jpg";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `MealApp | ${title}`,
      description,
      url: canonicalPath,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `MealApp ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `MealApp | ${title}`,
      description,
      images: [image],
    },
  };
}

export default async function IngredientDetailPage({ params }: IngredientDetailPageProps) {
  const { ingredient } = await params;

  return <IngredientMealsView ingredient={formatIngredientParam(ingredient)} />;
}
