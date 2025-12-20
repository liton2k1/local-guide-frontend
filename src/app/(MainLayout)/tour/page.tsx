import { Suspense } from "react";
import Tour from "./_components/Tour";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const dynamic = "force-dynamic";

// SEO
export const metadata = {
  title: "Explore Amazing Tours | Local Guide",
  description:
    "Discover the best tours and travel experiences to plan your perfect trip.",
};

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-5 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden shadow-none p-0">
                <Skeleton className="h-64 w-full" />
                <CardContent className="p-5">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      }
    >
      <Tour />
    </Suspense>
  );
}
