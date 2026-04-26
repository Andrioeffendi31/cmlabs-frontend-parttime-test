"use client";

import { Button } from "@/components/ui/button";

interface IngredientsErrorProps {
  error: Error;
  reset: () => void;
}

export default function IngredientsError({ error, reset }: IngredientsErrorProps) {
  return (
    <div className="rounded-3xl border border-destructive/30 bg-destructive/5 p-8 text-center">
      <p className="font-medium text-destructive">{error.message || "Unexpected error while loading ingredients."}</p>
      <Button className="mt-4" onClick={reset}>
        Try Again
      </Button>
    </div>
  );
}
