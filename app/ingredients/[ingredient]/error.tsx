"use client";

import { Button } from "@/components/ui/button";

interface IngredientDetailErrorProps {
  error: Error;
  reset: () => void;
}

export default function IngredientDetailError({ error, reset }: IngredientDetailErrorProps) {
  return (
    <div className="rounded-3xl border border-destructive/30 bg-destructive/5 p-8 text-center">
      <p className="font-medium text-destructive">{error.message || "Unexpected error while loading meals."}</p>
      <Button className="mt-4" onClick={reset}>
        Try Again
      </Button>
    </div>
  );
}
