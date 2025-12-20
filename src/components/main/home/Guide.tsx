/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetAllListingQuery } from "@/redux/features/listing/listingApi";
import { MapPin, Languages, Briefcase } from "lucide-react";
import Image from "next/image";

const Guide = () => {
  const { data, isLoading, isError } = useGetAllListingQuery({});

  if (isLoading) {
    return (
      <div className="container mx-auto px-5 mt-20">
        <div className="text-center mb-12">
          <Skeleton className="h-7 w-64 mx-auto mb-2" />
          <Skeleton className="h-5 w-96 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="shadow-none p-0">
              <div className="relative pt-8 pb-4 bg-linear-to-b from-muted/50 to-muted flex justify-center">
                <div className="relative">
                  <Skeleton className="w-48 h-48 rounded-full" />
                  <Skeleton className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-8 w-16 rounded-full" />
                </div>
              </div>

              <CardContent className="pt-6 pb-6">
                <Skeleton className="h-7 w-3/4 mb-4" />

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Skeleton className="w-5 h-5 shrink-0" />
                    <Skeleton className="h-5 w-full" />
                  </div>
                  <div className="flex items-start gap-3">
                    <Skeleton className="w-5 h-5 shrink-0" />
                    <Skeleton className="h-5 w-full" />
                  </div>
                  <div className="flex items-start gap-3">
                    <Skeleton className="w-5 h-5 shrink-0" />
                    <Skeleton className="h-5 w-full" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="container mx-auto px-5 mt-20">
        <div className="text-center">
          <p className="text-red-500">Failed to load guides</p>
        </div>
      </div>
    );
  }

  const guidesMap = new Map();

  data.data.forEach((listing: any) => {
    if (listing.guide && listing.guide._id) {
      const guideId = listing.guide._id;

      if (!guidesMap.has(guideId)) {
        let totalRating = 0;
        let reviewCount = 0;

        if (listing.reviews && listing.reviews.length > 0) {
          listing.reviews.forEach((review: any) => {
            totalRating += review.rating;
            reviewCount++;
          });
        }

        const averageRating =
          reviewCount > 0 ? (totalRating / reviewCount).toFixed(1) : 0;

        guidesMap.set(guideId, {
          id: listing.guide._id,
          name: listing.guide.name,
          expertise: listing.guide.expertise,
          location: listing.guide.address,
          languages: listing.guide.languages,
          image: listing.guide.profilePic,
          rating: averageRating,
          reviewCount: reviewCount,
        });
      } else {
        const existingGuide = guidesMap.get(guideId);
        if (listing.reviews && listing.reviews.length > 0) {
          let totalRating = 0;
          let reviewCount = existingGuide.reviewCount;

          listing.reviews.forEach((review: any) => {
            totalRating += review.rating;
            reviewCount++;
          });

          const currentTotal =
            parseFloat(existingGuide.rating) * existingGuide.reviewCount;
          const newTotal = currentTotal + totalRating;
          const newAverage = (newTotal / reviewCount).toFixed(1);

          guidesMap.set(guideId, {
            ...existingGuide,
            rating: newAverage,
            reviewCount: reviewCount,
          });
        }
      }
    }
  });

  const featuredGuides = Array.from(guidesMap.values())
    .sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating))
    .slice(0, 4);

  if (featuredGuides.length === 0) {
    return (
      <div className="container mx-auto px-5 mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">Top Rated Guides</h2>
          <p className="text-muted-foreground">
            No guides available at the moment
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-5 mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-2">Top Rated Guides</h2>
        <p className="text-muted-foreground">
          Meet our most experienced and loved local experts
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {featuredGuides.map((guide) => (
          <Card key={guide.id} className="shadow-none p-0 overflow-hidden">
            <div className="relative pt-8 pb-4 bg-linear-to-b from-muted/50 to-muted flex justify-center">
              <div className="relative">
                <Image
                  src={guide.image || "/placeholder.jpg"}
                  alt={guide.name}
                  width={200}
                  height={200}
                  className="w-40 h-40 object-cover rounded-full border-4 border-background shadow-lg"
                />
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-background px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-md border">
                  <span className="text-yellow-500">★</span>
                  <span>{guide.rating}</span>
                </div>
              </div>
            </div>

            <CardContent className="pb-5">
              <h3 className="text-xl font-bold mb-4">{guide.name}</h3>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Briefcase className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground">
                    {guide.expertise || "Guide"}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground">{guide.location}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Languages className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-foreground">{guide.languages}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Guide;
