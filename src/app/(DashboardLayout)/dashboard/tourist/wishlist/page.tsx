/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useGetAllListingQuery } from "@/redux/features/listing/listingApi";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  MapPin,
  Clock,
  Users,
  Star,
  MessageSquare,
  Globe,
  Award,
  Heart,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  const { data, isLoading } = useGetAllListingQuery({});
  const allListings = data?.data || [];

  // Load wishlist from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const savedWishlist = localStorage.getItem("tourWishlist");
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (error) {
        console.error("Error loading wishlist:", error);
        setWishlist([]);
      }
    }
  }, []);

  const removeFromWishlist = (listingId: string) => {
    const newWishlist = wishlist.filter((id) => id !== listingId);
    setWishlist(newWishlist);
    localStorage.setItem("tourWishlist", JSON.stringify(newWishlist));
  };

  const clearWishlist = () => {
    setWishlist([]);
    localStorage.removeItem("tourWishlist");
  };

  // Filter listings to only show wishlist items
  const wishlistListings = allListings.filter((listing: any) =>
    wishlist.includes(listing._id)
  );

  if (!mounted) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-5 py-10">
        <h1 className="text-4xl font-bold mb-8">My Wishlist</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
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
    );
  }

  return (
    <div>
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-3">
            <span className="bg-linear-to-r from-foreground via-foreground/80 to-foreground/60 bg-clip-text text-transparent">
              My Wishlist
            </span>
          </h1>
          <p className="text-muted-foreground text-lg">
            {wishlistListings.length === 0
              ? "You haven't added any tours to your wishlist yet"
              : `You have ${wishlistListings.length} tour${
                  wishlistListings.length !== 1 ? "s" : ""
                } in your wishlist`}
          </p>
        </div>
        {wishlistListings.length > 0 && (
          <Button variant="outline" onClick={clearWishlist}>
            <Trash2 className="w-4 h-4 mr-2" />
            Clear All
          </Button>
        )}
      </div>

      {wishlistListings.length === 0 ? (
        <Card className="shadow-none">
          <CardContent className="p-12 text-center">
            <Heart className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-muted-foreground text-lg mb-4">
              Your wishlist is empty
            </p>
            <p className="text-sm text-muted-foreground mb-6">
              Start adding tours to your wishlist to save them for later
            </p>
            <Link href="/tour">
              <Button>Explore Tour</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {wishlistListings.map((listing: any) => {
            const averageRating =
              listing.reviews?.length > 0
                ? (
                    listing.reviews.reduce(
                      (sum: number, r: any) => sum + r.rating,
                      0
                    ) / listing.reviews.length
                  ).toFixed(1)
                : 0;

            return (
              <Card
                key={listing._id}
                className="group overflow-hidden transition-all duration-300 p-0 shadow-none"
              >
                <div className="relative h-64 overflow-hidden bg-muted">
                  {listing.images && listing.images.length > 0 ? (
                    <Image
                      src={listing.images[0]}
                      alt={listing.title}
                      width={200}
                      height={200}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-muted">
                      <MapPin className="w-16 h-16 text-muted-foreground/50" />
                    </div>
                  )}

                  <div className="absolute top-4 left-4">
                    <Badge
                      variant={
                        listing.isActive === "ACTIVE" ? "default" : "secondary"
                      }
                      className="bg-white/90 text-primary backdrop-blur-sm"
                    >
                      {listing.isActive}
                    </Badge>
                  </div>

                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button
                      size="icon"
                      variant="secondary"
                      className="bg-white/90 hover:bg-white backdrop-blur-sm h-8 w-8"
                      onClick={() => removeFromWishlist(listing._id)}
                    >
                      <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                    </Button>
                    <Badge className="bg-primary/90 backdrop-blur-sm">
                      <Award className="w-3 h-3 mr-1" />
                      {listing.category}
                    </Badge>
                  </div>
                </div>

                <CardContent>
                  <h3 className="text-xl font-bold mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                    {listing.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {listing.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span className="truncate">{listing.city}</span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="truncate">{listing.duration}</span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Globe className="w-4 h-4 text-primary" />
                      <span className="truncate">{listing.language}</span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="w-4 h-4 text-primary" />
                      <span className="truncate">
                        Max {listing.maxGroupSize}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 mb-4 pb-4 border-b">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-sm">
                        {averageRating}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <MessageSquare className="w-4 h-4" />
                      <span>{listing.reviews?.length || 0} reviews</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-2xl font-bold text-primary">
                        {listing.fee} Tk
                      </div>
                    </div>

                    <Link href={`/tour/${listing._id}`}>
                      <Button className="bg-primary hover:bg-primary/90">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
