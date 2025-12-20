/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetAllListingQuery } from "@/redux/features/listing/listingApi";
import Image from "next/image";
import Link from "next/link";

const PopularTour = () => {
  const { data, isLoading, isError } = useGetAllListingQuery({});

  if (isLoading) {
    return (
      <div className="container mx-auto px-5 mt-20">
        <Skeleton className="h-9 w-64 mx-auto mb-2" />
        <Skeleton className="h-9 w-96 mx-auto mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="overflow-hidden shadow-none p-0">
              <Skeleton className="h-64 w-full" />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (isError || !data?.data) {
    return (
      <div className="container mx-auto px-5 mt-20">
        <h2 className="text-3xl font-bold mb-8 text-center">
          ToPopularTour Tour
        </h2>
        <div className="text-center text-muted-foreground">
          Failed to load tours
        </div>
      </div>
    );
  }

  // Filter only ACTIVE listings
  const activeListings = data.data.filter(
    (listing: any) => listing.isActive === "ACTIVE"
  );

  // Calculate average rating for each listing and sort by rating
  const topRatedTours = activeListings
    .map((listing: any) => {
      const averageRating =
        listing.reviews?.length > 0
          ? listing.reviews.reduce((sum: number, r: any) => sum + r.rating, 0) /
            listing.reviews.length
          : 0;

      return {
        ...listing,
        averageRating,
      };
    })
    .sort((a: any, b: any) => b.averageRating - a.averageRating)
    .slice(0, 4);

  if (topRatedTours.length === 0) {
    return (
      <div className="container mx-auto px-5 mt-20">
        <h2 className="text-3xl font-bold mb-8 text-center">Popular Tour</h2>
        <div className="text-center text-muted-foreground">
          No tours available
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-5 mt-20">
      <h2 className="text-3xl font-bold text-center mb-2">Popular Tour</h2>
      <p className="text-center text-muted-foreground mb-8">
        Discover the most loved tours chosen by travelers.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {topRatedTours.map((tour: any) => (
          <Link key={tour._id} href={`/tour/${tour._id}`}>
            <Card className="overflow-hidden group cursor-pointer shadow-none p-0">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={tour.images?.[0] || "/placeholder.jpg"}
                  alt={tour.title}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-1">{tour.title}</h3>
                  <p className="text-sm opacity-90">
                    {tour.reviews?.length || 0} reviews • ⭐{" "}
                    {tour.averageRating.toFixed(1)}
                  </p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PopularTour;
