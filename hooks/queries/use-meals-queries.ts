"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchIngredients, fetchMealDetail, fetchMealsByIngredient } from "@/lib/api/meals";

export function useIngredientsQuery() {
  return useQuery({
    queryKey: ["ingredients"],
    queryFn: fetchIngredients,
  });
}

export function useMealsByIngredientQuery(ingredient: string) {
  return useQuery({
    queryKey: ["meals", ingredient],
    queryFn: () => fetchMealsByIngredient(ingredient),
    enabled: Boolean(ingredient),
  });
}

export function useMealDetailQuery(id: string) {
  return useQuery({
    queryKey: ["mealDetail", id],
    queryFn: () => fetchMealDetail(id),
    enabled: Boolean(id),
  });
}
