"use client";

import { motion } from "framer-motion";
import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Card } from "@/components/ui/card";
import type { Ingredient } from "@/lib/types/mealdb";

interface IngredientCardProps {
  ingredient: Ingredient;
  index: number;
}

const surfaces = [
  "bg-[#f3de54]",
  "bg-[#e8f0e7]",
  "bg-[#f7e7d1]",
  "bg-[#e3efe8]",
];

const ingredientImageBaseUrl =
  process.env.NEXT_PUBLIC_MEALDB_INGREDIENT_IMAGE_BASE_URL?.replace(/\/+$/, "");

if (!ingredientImageBaseUrl) {
  throw new Error("Missing environment variable: NEXT_PUBLIC_MEALDB_INGREDIENT_IMAGE_BASE_URL");
}

export function IngredientCard({ ingredient, index }: IngredientCardProps) {
  const imageSrc = `${ingredientImageBaseUrl}/${encodeURIComponent(ingredient.strIngredient)}.png`;
  const surface = surfaces[index % surfaces.length];

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}>
      <Link
        href={`/ingredients/${encodeURIComponent(ingredient.strIngredient)}`}
        className="block">
        <Card className="paper-panel h-full overflow-hidden rounded-[1.8rem] border border-border/90 py-0 shadow-[0_10px_24px_rgba(53,36,28,0.12)]">
          <div
            className={`relative flex h-44 items-center justify-center border-b border-border/90 ${surface}`}>
            <Image
              src={imageSrc}
              alt={ingredient.strIngredient}
              width={190}
              height={190}
              className="object-contain drop-shadow-[0_14px_16px_rgba(0,0,0,0.18)] transition duration-500 group-hover/card:scale-110"
            />
          </div>

          <div className="space-y-3 px-5 py-4">
            <h3 className="line-clamp-2 text-[2rem] leading-[0.95] tracking-tight">
              {ingredient.strIngredient}
            </h3>
            <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
              {ingredient.strDescription?.trim() ||
                "Read meals curated for this ingredient."}
            </p>
            <div className="flex items-center justify-between border-t border-border/80 pt-3 text-sm font-semibold">
              <span>Open Collection</span>
              <ArrowUpRightIcon className="size-4" />
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
