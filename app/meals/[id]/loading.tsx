import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function MealLoading() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Skeleton className="h-[340px] rounded-[2rem]" />
        <div className="space-y-3">
          <Skeleton className="h-7 w-24 rounded-full" />
          <Skeleton className="h-14 w-full max-w-md" />
          <Skeleton className="h-5 w-full max-w-xl" />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-3 rounded-3xl p-6">
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-3/4" />
        </Card>
        <Card className="rounded-3xl p-6">
          <Skeleton className="h-10 w-28" />
          <Skeleton className="mt-4 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-4/5" />
        </Card>
      </div>
    </div>
  );
}
