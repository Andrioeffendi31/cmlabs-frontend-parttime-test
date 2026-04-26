"use client";

import { Button } from "@/components/ui/button";

interface MealErrorProps {
  error: Error;
  reset: () => void;
}

export default function MealError({ error, reset }: MealErrorProps) {
  return (
    <div className="rounded-3xl border border-destructive/30 bg-destructive/5 p-8 text-center">
      <p className="font-medium text-destructive">{error.message || "Unexpected error while loading meal detail."}</p>
      <Button className="mt-4" onClick={reset}>
        Try Again
      </Button>
    </div>
  );
}
