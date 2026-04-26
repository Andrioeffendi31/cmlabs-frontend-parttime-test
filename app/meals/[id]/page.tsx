import type { Metadata } from "next";

import { MealDetailView } from "@/components/meal-detail/meal-detail-view";
import { fetchMealDetail } from "@/lib/api/meals";

interface MealDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: MealDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const meal = await fetchMealDetail(id);
  const canonicalPath = `/meals/${id}`;

  if (!meal) {
    return {
      title: "Meal Not Found",
      description: "Meal detail is not available.",
      alternates: {
        canonical: canonicalPath,
      },
      openGraph: {
        title: "MealApp | Meal Not Found",
        description: "Meal detail is not available.",
        url: canonicalPath,
        images: [
          {
            url: "/photos/pexels-shvetsa-12673629.jpg",
            width: 1200,
            height: 630,
            alt: "Meal not found",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "MealApp | Meal Not Found",
        description: "Meal detail is not available.",
        images: ["/photos/pexels-shvetsa-12673629.jpg"],
      },
    };
  }

  const instructionSnippet = meal.strInstructions.replace(/\s+/g, " ").trim().slice(0, 140);
  const description = `${meal.strMeal} recipe${meal.strArea ? ` from ${meal.strArea}` : ""}. ${instructionSnippet}${instructionSnippet.endsWith(".") ? "" : "."}`;

  return {
    title: meal.strMeal,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `MealApp | ${meal.strMeal}`,
      description,
      url: canonicalPath,
      images: [
        {
          url: meal.strMealThumb,
          width: 1200,
          height: 630,
          alt: meal.strMeal,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `MealApp | ${meal.strMeal}`,
      description,
      images: [meal.strMealThumb],
    },
  };
}

export default async function MealDetailPage({ params }: MealDetailPageProps) {
  const { id } = await params;

  return <MealDetailView id={id} />;
}
