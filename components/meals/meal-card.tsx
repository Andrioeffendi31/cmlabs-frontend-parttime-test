"use client";

import { motion } from "framer-motion";
import { ArrowUpRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Card } from "@/components/ui/card";
import type { MealSummary } from "@/lib/types/mealdb";

interface MealCardProps {
  meal: MealSummary;
}

export function MealCard({ meal }: MealCardProps) {
  return (
    <motion.div
      whileHover={{ y: -7 }}
      transition={{ duration: 0.22, ease: "easeOut" }}>
      <Link href={`/meals/${meal.idMeal}`} className="block">
        <Card className="group/card paper-panel relative h-80 overflow-hidden rounded-[1.7rem] border border-border/90 py-0">
          <Image
            src={meal.strMealThumb}
            alt={meal.strMeal}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className="object-cover object-center transition duration-500 group-hover/card:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />

          <div className="absolute inset-x-5 bottom-5 space-y-3 text-white">
            <h3 className="line-clamp-2 text-[2.3rem] leading-[0.88] tracking-tight">
              {meal.strMeal}
            </h3>
            <div className="flex items-center justify-between border-t border-white/35 pt-3 text-sm font-medium">
              <span>Read Recipe</span>
              <ArrowUpRightIcon className="size-4" />
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
