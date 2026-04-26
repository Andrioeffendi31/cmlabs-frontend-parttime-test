import type { Metadata } from "next";

import { IngredientsView } from "@/components/ingredients/ingredients-view";

export const metadata: Metadata = {
  title: "Home",
  description:
    "MealApp home page to discover ingredients, explore food galleries, and find complete recipes.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "MealApp | Home",
    description:
      "MealApp home page to discover ingredients, explore food galleries, and find complete recipes.",
    url: "/",
    images: [
      {
        url: "/photos/pexels-shvetsa-12673629.jpg",
        width: 1200,
        height: 630,
        alt: "MealApp Home",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MealApp | Home",
    description:
      "MealApp home page to discover ingredients, explore food galleries, and find complete recipes.",
    images: ["/photos/pexels-shvetsa-12673629.jpg"],
  },
};

export default function HomePage() {
  return <IngredientsView />;
}
