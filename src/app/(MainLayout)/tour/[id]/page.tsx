/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useGetSingleListingQuery } from "@/redux/features/listing/listingApi";
import { useGetTourRatingQuery } from "@/redux/features/review/reviewApi";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Clock,
  Users,
  Star,
  Globe,
  Award,
  Calendar,
  ArrowLeft,
  Banknote,
  Phone,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import BookingDialog from "@/components/booking/BookingDialog";

const TourDetailsPage = () => {
  const params = useParams();
  const id = params?.id as string;
  const { data, isLoading, isError } = useGetSingleListingQuery(id);
  const { data: ratingData } = useGetTourRatingQuery(id);
  const listing = data?.data;
  const [selectedImage, setSelectedImage] = useState(0);
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="container mx-auto px-5 py-10">
        <Skeleton className="h-96 w-full mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Skeleton className="h-64 w-full" />
          </div>
          <div>
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !listing) {
    return (
      <div className="container mx-auto px-5 py-20 text-center">
        <p className="text-red-500 text-lg mb-4">Tour not found</p>
        <Link href="/tour">
          <Button>
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </Button>
        </Link>
      </div>
    );
  }

  const averageRating = ratingData?.data?.averageRating || 0;
  const totalReviews = ratingData?.data?.totalReviews || 0;

  return (
    <>
      <div className="container mx-auto px-5 mt-5 mb-20">
        {/* Image Gallery */}
        <div className="mb-8">
          <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden mb-4">
            {listing.images && listing.images.length > 0 ? (
              <Image
                width={500}
                height={500}
                src={listing.images[selectedImage]}
                alt={listing.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-muted">
                <MapPin className="w-24 h-24 text-muted-foreground/50" />
              </div>
            )}

            {/* Status Badge */}
            <div className="absolute top-4 left-4">
              <Badge
                variant={
                  listing.isActive === "ACTIVE" ? "default" : "secondary"
                }
                className="bg-primary text-white backdrop-blur-sm"
              >
                {listing.isActive}
              </Badge>
            </div>
          </div>

          {/* Thumbnails */}
          {listing.images && listing.images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2">
              {listing.images.map((image: string, index: number) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative h-20 w-28 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    selectedImage === index
                      ? "border-primary"
                      : "border-transparent hover:border-muted-foreground"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${listing.title} ${index + 1}`}
                    width={500}
                    height={500}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Tour Details */}
          <div className="lg:col-span-2">
            {/* Title & Category */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                  <Award className="w-3 h-3 mr-1" />
                  {listing.category}
                </Badge>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-lg">{averageRating}</span>
                  <span className="text-muted-foreground">
                    ({totalReviews} reviews)
                  </span>
                </div>
              </div>
              <h1 className="text-4xl font-bold mb-2">{listing.title}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{listing.city}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Banknote className="w-4 h-4" />
                <span>{listing.fee} Tk</span>
              </div>
            </div>

            {/* Quick Info */}
            <Card className="mb-6 shadow-none">
              <CardContent className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-semibold">{listing.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Max Group</p>
                      <p className="font-semibold">{listing.maxGroupSize}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Globe className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Language</p>
                      <p className="font-semibold">{listing.language}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Meeting Point
                      </p>
                      <p className="font-semibold text-sm line-clamp-1">
                        {listing.meetingPoint}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card className="mb-6 shadow-none">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">About This Tour</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {listing.description}
                </p>
              </CardContent>
            </Card>

            {/* Itinerary */}
            <Card className="mb-6 shadow-none">
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Itinerary</h2>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                  {listing.itinerary}
                </p>
              </CardContent>
            </Card>

            {/* Reviews Section */}
            {listing.reviews && listing.reviews.length > 0 && (
              <Card className="shadow-none">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">Reviews</h2>
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-lg">
                        {averageRating}
                      </span>
                      <span className="text-muted-foreground">
                        ({totalReviews} reviews)
                      </span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {listing.reviews.map((review: any) => (
                      <div key={review._id}>
                        <div className="flex items-start gap-4">
                          <Avatar>
                            <AvatarImage src={review.tourist?.profilePic} />
                            <AvatarFallback>
                              {review.tourist?.name?.charAt(0) || "U"}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <p className="font-semibold">
                                  {review.tourist?.name}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {new Date(
                                    review.createdAt
                                  ).toLocaleDateString()}
                                </p>
                              </div>
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < review.rating
                                        ? "fill-yellow-400 text-yellow-400"
                                        : "text-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-muted-foreground">
                              {review.comment}
                            </p>
                          </div>
                        </div>
                        <Separator className="mt-6" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Booking Card & Guide Info */}
          <div className="lg:col-span-1">
            {/* Guide Info */}
            {listing.guide && (
              <Card className="shadow-none">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4">Your Guide</h3>
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={listing.guide.profilePic} />
                      <AvatarFallback>
                        {listing.guide.name?.charAt(0) || "G"}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-lg">
                        {listing.guide.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {listing.guide.expertise}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {listing.guide.bio}
                  </p>

                  <Separator className="my-4" />

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <Globe className="w-4 h-4 text-muted-foreground" />
                      <span>{listing.guide.languages}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{listing.guide.address}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span>{listing.guide.phone}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span>{listing.guide.email}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Banknote className="w-4 h-4 text-muted-foreground" />
                      <span>{listing.guide.dailyRate || 0} Tk (Per day)</span>
                    </div>
                  </div>

                  <Button
                    className="w-full mt-4"
                    onClick={() => setBookingDialogOpen(true)}
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Booking Dialog */}
      <BookingDialog
        open={bookingDialogOpen}
        onOpenChange={setBookingDialogOpen}
        listingId={listing._id}
        listingTitle={listing.title}
        fee={listing.fee}
      />
    </>
  );
};

export default TourDetailsPage;
