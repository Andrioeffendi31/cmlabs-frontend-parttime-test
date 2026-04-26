import type { NextConfig } from "next";

const mealDbIngredientImageBaseUrl =
  process.env.NEXT_PUBLIC_MEALDB_INGREDIENT_IMAGE_BASE_URL;

if (!mealDbIngredientImageBaseUrl) {
  throw new Error(
    "Missing environment variable: NEXT_PUBLIC_MEALDB_INGREDIENT_IMAGE_BASE_URL",
  );
}

const mealDbIngredientImageHost = new URL(mealDbIngredientImageBaseUrl).hostname;

const nextConfig: NextConfig = {
  htmlLimitedBots: /.*/,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: mealDbIngredientImageHost,
      },
    ],
  },
};

export default nextConfig;
