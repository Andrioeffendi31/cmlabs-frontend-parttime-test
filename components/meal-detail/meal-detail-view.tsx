"use client";

import { AlertCircleIcon } from "lucide-react";

import { MealHero } from "@/components/meal-detail/meal-hero";
import { MealInfo } from "@/components/meal-detail/meal-info";
import { RecipeList } from "@/components/meal-detail/recipe-list";
import { YoutubeEmbed } from "@/components/meal-detail/youtube-embed";
import { PageTransition } from "@/components/shared/page-transition";
import { RouteBreadcrumb } from "@/components/shared/route-breadcrumb";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useMealDetailQuery } from "@/hooks/queries/use-meals-queries";

interface MealDetailViewProps {
  id: string;
}

function MealDetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <Skeleton className="h-[340px] rounded-[1.8rem]" />
        <div className="space-y-3">
          <Skeleton className="h-7 w-24 rounded-full" />
          <Skeleton className="h-16 w-full max-w-md" />
          <Skeleton className="h-5 w-full max-w-xl" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-3 rounded-[1.7rem] p-6">
          <Skeleton className="h-11 w-40" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-3/4" />
        </Card>
        <Card className="rounded-[1.7rem] p-6">
          <Skeleton className="h-11 w-28" />
          <Skeleton className="mt-4 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-4/5" />
        </Card>
      </div>
    </div>
  );
}

export function MealDetailView({ id }: MealDetailViewProps) {
  const { data, isPending, isError, refetch } = useMealDetailQuery(id);

  if (isPending) {
    return <MealDetailSkeleton />;
  }

  if (isError) {
    return (
      <div className="rounded-[1.7rem] border border-destructive/40 bg-destructive/10 p-8 text-center">
        <AlertCircleIcon className="mx-auto mb-3 size-8 text-destructive" />
        <p className="mb-4 font-medium">Failed to load meal details.</p>
        <Button className="rounded-full" onClick={() => refetch()}>
          Try Again
        </Button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-[1.7rem] border border-border bg-card p-10 text-center">
        <h3 className="text-4xl leading-none">Meal not found</h3>
        <p className="mt-2 text-sm text-muted-foreground">The requested meal id does not exist in the current dataset.</p>
      </div>
    );
  }

  return (
    <PageTransition className="space-y-8">
      <RouteBreadcrumb
        items={[
          { label: "Ingredients", href: "/ingredients" },
          { label: data.strMeal },
        ]}
      />

      <MealHero meal={data} />

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <MealInfo meal={data} />
        <aside className="space-y-6">
          <RecipeList recipe={data.recipe} />
          <YoutubeEmbed src={data.youtubeEmbedUrl} />
        </aside>
      </section>
    </PageTransition>
  );
}
