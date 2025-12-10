/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { useGetAllListingQuery } from "@/redux/features/listing/listingApi";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Clock,
  Users,
  Star,
  MessageSquare,
  Globe,
  Award,
  Search,
  Filter,
  X,
  Heart,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";

const Tour = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialSearch = searchParams.get("search") || "";

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const queryParams: Record<string, any> = {};
  if (searchQuery) queryParams.searchTerm = searchQuery;
  if (category && category !== "all") queryParams.category = category;
  if (city && city !== "all") queryParams.city = city;
  if (sortBy) queryParams.sort = sortBy;

  const { data, isLoading, isError } = useGetAllListingQuery(queryParams);

  // FILTER ADDED → Only "ACTIVE" tours visible
  const listings = (data?.data || []).filter(
    (listing: any) => listing.isActive === "ACTIVE"
  );

  const { data: allData } = useGetAllListingQuery({});
  const allListings = allData?.data || [];

  const uniqueCategories = useMemo(() => {
    const categories = allListings
      .map((listing: any) => listing.category)
      .filter(Boolean);
    return [...new Set(categories)].sort() as string[];
  }, [allListings]);

  const uniqueCities = useMemo(() => {
    const cities = allListings
      .map((listing: any) => listing.city)
      .filter(Boolean);
    return [...new Set(cities)].sort() as string[];
  }, [allListings]);

  // Load wishlist from localStorage on mount
  useEffect(() => {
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

  useEffect(() => {
    const urlSearch = searchParams.get("search");
    if (urlSearch) {
      setSearchQuery(urlSearch);
    }
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/tour?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setCategory("");
    setCity("");
    setSortBy("");
    router.push("/tour");
  };

  const toggleWishlist = (listingId: string) => {
    setWishlist((prev) => {
      const newWishlist = prev.includes(listingId)
        ? prev.filter((id) => id !== listingId)
        : [...prev, listingId];

      // Save to localStorage
      localStorage.setItem("tourWishlist", JSON.stringify(newWishlist));
      return newWishlist;
    });
  };

  const isInWishlist = (listingId: string) => {
    return wishlist.includes(listingId);
  };

  const hasActiveFilters = searchQuery || category || city || sortBy;

  if (isLoading) {
    return (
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
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto px-5 py-20 text-center">
        <p className="text-red-500 text-lg">
          Failed to load tour. Please try again later.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="container mx-auto px-5 my-20">
        {/* Search & Filter Section */}
        <Card className="mb-8 shadow-none">
          <CardContent className="p-6">
            <form onSubmit={handleSearch} className="space-y-4">
              {/* Search Input */}
              <div className="flex gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <Input
                    type="text"
                    placeholder="Search tour by name, city, or category..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button type="submit">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>

              {/* Filters */}
              {showFilters && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                  <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {uniqueCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={city} onValueChange={setCity}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select City" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Cities</SelectItem>
                      {uniqueCities.map((cityName) => (
                        <SelectItem key={cityName} value={cityName}>
                          {cityName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Sort By" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="-createdAt">Newest First</SelectItem>
                      <SelectItem value="createdAt">Oldest First</SelectItem>
                      <SelectItem value="fee">Price: Low to High</SelectItem>
                      <SelectItem value="-fee">Price: High to Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Active Filters */}
              {hasActiveFilters && (
                <div className="flex items-center gap-2 flex-wrap pt-2">
                  <span className="text-sm text-muted-foreground">
                    Active filters:
                  </span>

                  {searchQuery && (
                    <Badge variant="secondary" className="gap-1">
                      Search: {searchQuery}
                      <X
                        className="w-3 h-3 cursor-pointer"
                        onClick={() => setSearchQuery("")}
                      />
                    </Badge>
                  )}

                  {category && category !== "all" && (
                    <Badge variant="secondary" className="gap-1">
                      Category: {category}
                      <X
                        className="w-3 h-3 cursor-pointer"
                        onClick={() => setCategory("")}
                      />
                    </Badge>
                  )}

                  {city && city !== "all" && (
                    <Badge variant="secondary" className="gap-1">
                      City: {city}
                      <X
                        className="w-3 h-3 cursor-pointer"
                        onClick={() => setCity("")}
                      />
                    </Badge>
                  )}

                  {sortBy && (
                    <Badge variant="secondary" className="gap-1">
                      Sort: {sortBy.replace("-", "").replace(/([A-Z])/g, " $1")}
                      <X
                        className="w-3 h-3 cursor-pointer"
                        onClick={() => setSortBy("")}
                      />
                    </Badge>
                  )}

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="h-6"
                  >
                    Clear all
                  </Button>
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-3">
            <span className="bg-linear-to-r from-foreground via-foreground/80 to-foreground/60 bg-clip-text text-transparent">
              {searchQuery
                ? `Search results for "${searchQuery}"`
                : "Explore Amazing Tour"}
            </span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Discover {listings.length} authentic local experiences
          </p>
        </div>

        {listings.length === 0 ? (
          <Card className="shadow-none">
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground text-lg mb-4">
                {hasActiveFilters
                  ? "No tour found matching your criteria."
                  : "No tour available at the moment."}
              </p>
              {hasActiveFilters && (
                <Button onClick={clearFilters}>Clear Filters</Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing: any) => {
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
                          listing.isActive === "ACTIVE"
                            ? "default"
                            : "secondary"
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
                        onClick={() => toggleWishlist(listing._id)}
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            isInWishlist(listing._id)
                              ? "fill-red-500 text-red-500"
                              : "text-gray-600"
                          }`}
                        />
                      </Button>
                      <Badge className="bg-primary/90 backdrop-blur-sm">
                        <Award className="w-3 h-3 mr-1" />
                        {listing.category}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-5">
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
    </>
  );
};

export default Tour;
