/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from "react";
import { useGetMyBookingsQuery } from "@/redux/features/booking/bookingApi";
import { useCreateReviewMutation } from "@/redux/features/review/reviewApi";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Calendar,
  Clock,
  MapPin,
  CreditCard,
  CheckCircle,
  XCircle,
  AlertCircle,
  Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";

const MyTrips = () => {
  const { data, isLoading, isError } = useGetMyBookingsQuery(undefined);
  const [createReview, { isLoading: isCreatingReview }] =
    useCreateReviewMutation();
  const bookings = data?.data || [];

  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleReviewSubmit = async () => {
    if (!selectedBooking) return;

    // Validate data before submission
    const listingId = selectedBooking.listing?._id;
    const guideId = selectedBooking.listing?.guide;

    if (!listingId) {
      toast.error("Tour information is missing");
      console.error("Missing listing ID:", selectedBooking);
      return;
    }

    if (!guideId) {
      toast.error("Guide information is missing");
      console.error("Missing guide ID:", selectedBooking);
      return;
    }

    console.log("Submitting review:", {
      listing: listingId,
      guide: guideId,
      rating,
      comment,
    });

    try {
      await createReview({
        listing: listingId,
        guide: guideId,
        rating,
        comment,
      }).unwrap();

      toast.success("Review submitted successfully!");
      setIsDialogOpen(false);
      setRating(5);
      setComment("");
      setSelectedBooking(null);
    } catch (err: any) {
      console.error("Review submission error:", err);
      toast.error(err?.data?.message || "Failed to submit review");
    }
  };

  const openReviewDialog = (booking: any) => {
    // console.log("Opening review dialog for booking:", booking);
    // console.log("Listing ID:", booking.listing?._id);
    // console.log("Guide ID:", booking.listing?.guide);
    setSelectedBooking(booking);
    setIsDialogOpen(true);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto px-5 py-20 text-center">
        <XCircle className="w-16 h-16 mx-auto mb-4 text-red-500" />
        <p className="text-red-500 text-lg mb-4">Failed to load data!</p>
        <Button onClick={() => window.location.reload()}>Retry</Button>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return <CheckCircle className="w-4 h-4" />;
      case "PENDING":
        return <AlertCircle className="w-4 h-4" />;
      case "CANCELLED":
        return <XCircle className="w-4 h-4" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "CONFIRMED":
        return "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300";
      case "PENDING":
        return "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300";
      case "CANCELLED":
        return "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-300";
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case "PAID":
        return "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300";
      case "UNPAID":
        return "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-950 dark:text-gray-300";
    }
  };

  return (
    <div className="container mx-auto px-5 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">My Bookings</h1>
      </div>

      {/* Empty State */}
      {bookings.length === 0 ? (
        <Card className="shadow-none">
          <CardContent className="p-12 text-center">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No bookings yet</h3>
            <p className="text-muted-foreground mb-6">
              You haven&apos;t made any bookings. Start exploring amazing tours!
            </p>
            <Link href="/tour">
              <Button size="lg">Browse Tour</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="shadow-none">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Total Bookings
                    </p>
                    <p className="text-3xl font-bold">{bookings.length}</p>
                  </div>
                  <Calendar className="w-10 h-10 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-none">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Confirmed
                    </p>
                    <p className="text-3xl font-bold text-green-600">
                      {
                        bookings.filter((b: any) => b.status === "CONFIRMED")
                          .length
                      }
                    </p>
                  </div>
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-none">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Total Spent
                    </p>
                    <p className="text-3xl font-bold text-primary">
                      {bookings.reduce(
                        (sum: number, b: any) => sum + (b.payment?.amount || 0),
                        0
                      )}{" "}
                      Tk
                    </p>
                  </div>
                  <CreditCard className="w-10 h-10 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bookings Table */}
          <Card className="shadow-none p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[300px]">Tour</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Tourist</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead className="text-right">Review</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.map((booking: any) => (
                  <TableRow key={booking._id}>
                    {/* Tour Info */}
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative w-16 h-16 rounded-md overflow-hidden shrink-0">
                          <Image
                            src={
                              booking.listing?.images?.[0] || "/placeholder.jpg"
                            }
                            alt={booking.listing?.title || "Tour"}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm line-clamp-1">
                            {booking.listing?.title}
                          </p>
                          <Badge variant="outline" className="mt-1 text-xs">
                            {booking.listing?.category}
                          </Badge>
                        </div>
                      </div>
                    </TableCell>

                    {/* Date & Time */}
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span>
                            {new Date(booking.date).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{booking.time}</span>
                        </div>
                      </div>
                    </TableCell>

                    {/* Location */}
                    <TableCell>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>{booking.listing?.city}</span>
                      </div>
                    </TableCell>

                    {/* Tourist */}
                    <TableCell>
                      <div className="text-sm">
                        <p className="font-medium">{booking.tourist?.name}</p>
                        <p className="text-muted-foreground text-xs">
                          {booking.tourist?.email}
                        </p>
                      </div>
                    </TableCell>

                    {/* Amount */}
                    <TableCell>
                      <p className="font-semibold text-primary">
                        {booking.payment?.amount} Tk
                      </p>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge
                        className={`${getStatusColor(
                          booking.status
                        )} flex items-center gap-1 w-fit`}
                      >
                        {getStatusIcon(booking.status)}
                        {booking.status}
                      </Badge>
                    </TableCell>

                    {/* Payment Status */}
                    <TableCell>
                      <Badge
                        className={`${getPaymentStatusColor(
                          booking.payment?.status
                        )} w-fit`}
                      >
                        {booking.payment?.status}
                      </Badge>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right">
                      {booking.status === "CONFIRMED" ? (
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => openReviewDialog(booking)}
                        >
                          <Star className="w-4 h-4" />
                        </Button>
                      ) : (
                        <Button variant="default" size="sm" disabled>
                          <Star className="w-4 h-4" />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </>
      )}

      {/* Review Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Write a Review</DialogTitle>
            <DialogDescription>
              Share your experience with {selectedBooking?.listing?.title}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Tour Info */}
            {selectedBooking && (
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <div className="relative w-16 h-16 rounded-md overflow-hidden shrink-0">
                  <Image
                    src={
                      selectedBooking.listing?.images?.[0] || "/placeholder.jpg"
                    }
                    alt={selectedBooking.listing?.title || "Tour"}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm line-clamp-1">
                    {selectedBooking.listing?.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {selectedBooking.listing?.city}
                  </p>
                </div>
              </div>
            )}

            {/* Rating */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Rating (1-5)
              </label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  min="1"
                  max="5"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="w-20"
                />
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 cursor-pointer ${
                        star <= rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                      onClick={() => setRating(star)}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Comment */}
            <div>
              <label className="text-sm font-medium mb-2 block">
                Your Review
              </label>
              <Textarea
                placeholder="Share your experience..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
              />
            </div>

            {/* Submit Button */}
            <Button
              onClick={handleReviewSubmit}
              disabled={isCreatingReview || !comment.trim()}
              className="w-full"
            >
              {isCreatingReview ? "Submitting..." : "Submit Review"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MyTrips;
