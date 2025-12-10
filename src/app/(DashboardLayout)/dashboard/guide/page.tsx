/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  MapPin,
  Banknote,
} from "lucide-react";
import {
  useGetGuideBookingsQuery,
  useGetMyListingsQuery,
} from "@/redux/features/listing/listingApi";
import { useMemo } from "react";

const GuideInsights = () => {
  const { data: listingsData, isLoading: listingsLoading } =
    useGetMyListingsQuery({});
  const { data: bookingsData, isLoading: bookingsLoading } =
    useGetGuideBookingsQuery({});

  const listings = listingsData?.data || [];
  const bookings = bookingsData?.data || [];

  const analytics = useMemo(() => {
    const totalListings = listings.length;
    const activeListings = listings.filter((l: any) => l.isActive).length;

    const totalBookings = bookings.length;
    const confirmedBookings = bookings.filter(
      (b: any) => b.status === "CONFIRMED"
    ).length;
    const pendingBookings = bookings.filter(
      (b: any) => b.status === "PENDING"
    ).length;
    const completedBookings = bookings.filter(
      (b: any) => b.status === "COMPLETED"
    ).length;
    const cancelledBookings = bookings.filter(
      (b: any) => b.status === "CANCELLED"
    ).length;

    const totalRevenue = bookings
      .filter((b: any) => b.payment?.status === "PAID")
      .reduce((sum: number, b: any) => sum + (b.payment?.amount || 0), 0);

    const pendingRevenue = bookings
      .filter(
        (b: any) => b.status === "PENDING" && b.payment?.status === "UNPAID"
      )
      .reduce((sum: number, b: any) => sum + (b.payment?.amount || 0), 0);

    const bookingsByListing = listings.map((listing: any) => {
      const listingBookings = bookings.filter(
        (b: any) => b.listing?._id === listing._id
      );
      return {
        listingTitle: listing.title,
        city: listing.city,
        totalBookings: listingBookings.length,
        confirmed: listingBookings.filter((b: any) => b.status === "CONFIRMED")
          .length,
        revenue: listingBookings
          .filter((b: any) => b.payment?.status === "PAID")
          .reduce((sum: number, b: any) => sum + (b.payment?.amount || 0), 0),
      };
    });

    const topListings = [...bookingsByListing]
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    return {
      totalListings,
      activeListings,
      totalBookings,
      confirmedBookings,
      pendingBookings,
      completedBookings,
      cancelledBookings,
      totalRevenue,
      pendingRevenue,
      bookingsByListing,
      topListings,
    };
  }, [listings, bookings]);

  if (listingsLoading || bookingsLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Insights & Analytics</h1>
        <p className="text-muted-foreground mt-1">
          Track your performance and earnings
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics.totalRevenue.toLocaleString()} Tk
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              From{" "}
              {bookings.filter((b: any) => b.payment?.status === "PAID").length}{" "}
              paid bookings
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Revenue
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {analytics.pendingRevenue.toLocaleString()} Tk
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              From {analytics.pendingBookings} pending bookings
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Bookings
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.totalBookings}</div>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className="text-xs">
                {analytics.confirmedBookings} Confirmed
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Active Listings */}
        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Active Listings
            </CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.activeListings}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Out of {analytics.totalListings} total listings
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
            <CheckCircle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {analytics.confirmedBookings}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {analytics.pendingBookings}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {analytics.completedBookings}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Cancelled</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {analytics.cancelledBookings}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default GuideInsights;
