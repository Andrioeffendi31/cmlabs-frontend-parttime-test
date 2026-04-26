import type { Metadata } from "next";

import { IngredientsView } from "@/components/ingredients/ingredients-view";

export const metadata: Metadata = {
  title: "Ingredients",
  description: "Browse ingredient cards, search by name, and open curated meal galleries in MealApp.",
  alternates: {
    canonical: "/ingredients",
  },
  openGraph: {
    title: "MealApp | Ingredients",
    description: "Browse ingredient cards, search by name, and open curated meal galleries in MealApp.",
    url: "/ingredients",
    images: [
      {
        url: "/photos/pexels-shvetsa-12673629.jpg",
        width: 1200,
        height: 630,
        alt: "MealApp Ingredients",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MealApp | Ingredients",
    description: "Browse ingredient cards, search by name, and open curated meal galleries in MealApp.",
    images: ["/photos/pexels-shvetsa-12673629.jpg"],
  },
};

export default function IngredientsPage() {
  return <IngredientsView />;
}
