"use client";

import { SearchIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/use-debounce";
import { useAppStore } from "@/stores/use-app-store";

export function SearchIngredient() {
  const ingredientKeyword = useAppStore((state) => state.ingredientKeyword);
  const setIngredientKeyword = useAppStore((state) => state.setIngredientKeyword);
  const [inputValue, setInputValue] = useState(ingredientKeyword);
  const debouncedValue = useDebounce(inputValue, 300);

  useEffect(() => {
    setIngredientKeyword(debouncedValue);
  }, [debouncedValue, setIngredientKeyword]);

  return (
    <div className="flex w-full max-w-md items-center gap-2">
      <div className="relative w-full">
        <SearchIcon className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder="Search ingredients"
          className="h-12 rounded-full border-border bg-card pl-11 pr-4 text-sm"
        />
      </div>
      {inputValue ? (
        <Button
          variant="outline"
          size="icon"
          className="size-12 rounded-full border-border bg-card text-foreground hover:bg-primary hover:text-primary-foreground"
          onClick={() => {
            setInputValue("");
            setIngredientKeyword("");
          }}
        >
          <XIcon className="size-4" />
        </Button>
      ) : null}
    </div>
  );
}
