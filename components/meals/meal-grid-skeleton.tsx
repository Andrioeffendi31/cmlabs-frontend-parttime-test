import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function MealGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <Card key={index} className="h-80 rounded-[1.7rem] border border-border/90 py-0">
          <Skeleton className="h-full w-full rounded-[1.7rem]" />
        </Card>
      ))}
    </div>
  );
}
