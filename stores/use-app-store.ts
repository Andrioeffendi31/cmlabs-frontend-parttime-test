import { create } from "zustand";

interface AppState {
  ingredientKeyword: string;
  mealKeyword: string;
  isGlobalLoading: boolean;
  setIngredientKeyword: (value: string) => void;
  setMealKeyword: (value: string) => void;
  setGlobalLoading: (value: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  ingredientKeyword: "",
  mealKeyword: "",
  isGlobalLoading: false,
  setIngredientKeyword: (value) => set({ ingredientKeyword: value }),
  setMealKeyword: (value) => set({ mealKeyword: value }),
  setGlobalLoading: (value) => set({ isGlobalLoading: value }),
}));
