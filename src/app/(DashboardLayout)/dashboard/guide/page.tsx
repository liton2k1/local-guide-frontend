/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Banknote,
} from "lucide-react";
import { useGetAllBookingsQuery } from "@/redux/features/booking/bookingApi";

type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";

const bookingColor: Record<BookingStatus, string> = {
  PENDING: "bg-gray-500 text-white",
  CONFIRMED: "bg-blue-600 text-white",
  CANCELLED: "bg-red-600 text-white",
  COMPLETED: "bg-green-700 text-white",
};

const Dashboard = () => {
  const { data, isLoading } = useGetAllBookingsQuery(undefined);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  const bookings = data?.data || [];

  // Calculate statistics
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
    .filter((b: any) => b.payment?.status === "UNPAID")
    .reduce((sum: number, b: any) => sum + (b.payment?.amount || 0), 0);

  const uniqueTourists = new Set(bookings.map((b: any) => b.tourist?._id)).size;

  // Get upcoming bookings (confirmed and pending)
  const upcomingBookings = bookings
    .filter(
      (b: any) =>
        (b.status === "CONFIRMED" || b.status === "PENDING") &&
        new Date(b.date) >= new Date()
    )
    .sort(
      (a: any, b: any) =>
        new Date(a.date).getTime() - new Date(b.date).getTime()
    )
    .slice(0, 5);

  // Recent bookings
  const recentBookings = [...bookings]
    .sort(
      (a: any, b: any) =>
        new Date(b.createdAt || b.date).getTime() -
        new Date(a.createdAt || a.date).getTime()
    )
    .slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Guide Dashboard Insights</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s your booking overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Bookings */}
        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Bookings
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBookings}</div>
            <p className="text-xs text-muted-foreground">
              {confirmedBookings} confirmed, {pendingBookings} pending
            </p>
          </CardContent>
        </Card>

        {/* Total Revenue */}
        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalRevenue.toFixed(2)}Tk
            </div>
            <p className="text-xs text-muted-foreground">
              {pendingRevenue.toFixed(2)}Tk pending
            </p>
          </CardContent>
        </Card>

        {/* Unique Tourists */}
        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Tourists
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{uniqueTourists}</div>
            <p className="text-xs text-muted-foreground">Unique customers</p>
          </CardContent>
        </Card>

        {/* Completion Rate */}
        <Card className="shadow-none">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Completion Rate
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalBookings > 0
                ? ((completedBookings / totalBookings) * 100).toFixed(1)
                : 0}
              %
            </div>
            <p className="text-xs text-muted-foreground">
              {completedBookings} completed tours
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Status Breakdown */}
      <Card className="shadow-none">
        <CardHeader>
          <CardTitle>Booking Status Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <CheckCircle className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Confirmed
                </p>
                <p className="text-2xl font-bold">{confirmedBookings}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Pending
                </p>
                <p className="text-2xl font-bold">{pendingBookings}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <AlertCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Completed
                </p>
                <p className="text-2xl font-bold">{completedBookings}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <XCircle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Cancelled
                </p>
                <p className="text-2xl font-bold">{cancelledBookings}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Upcoming Bookings */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Upcoming Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingBookings.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No upcoming bookings
              </p>
            ) : (
              <div className="space-y-4">
                {upcomingBookings.map((booking: any) => (
                  <div
                    key={booking._id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div className="space-y-1">
                      <p className="font-medium text-sm">
                        {booking.listing?.title || "N/A"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {booking.tourist?.name || "N/A"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(booking.date).toLocaleDateString()} at{" "}
                        {booking.time || "N/A"}
                      </p>
                    </div>
                    <Badge
                      className={bookingColor[booking.status as BookingStatus]}
                    >
                      {booking.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Bookings */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            {recentBookings.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No recent bookings
              </p>
            ) : (
              <div className="space-y-4">
                {recentBookings.map((booking: any) => (
                  <div
                    key={booking._id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div className="space-y-1">
                      <p className="font-medium text-sm">
                        {booking.listing?.title || "N/A"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {booking.tourist?.name || "N/A"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {booking.payment?.amount?.toFixed(2) || "N/A"}Tk
                      </p>
                    </div>
                    <Badge
                      className={bookingColor[booking.status as BookingStatus]}
                    >
                      {booking.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* All Bookings Table */}
      <Card className="shadow-none">
        <CardHeader>
          <CardTitle>All Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Listing</TableHead>
                  <TableHead>Tourist</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-4">
                      No bookings found
                    </TableCell>
                  </TableRow>
                ) : (
                  bookings.map((booking: any) => (
                    <TableRow key={booking._id}>
                      <TableCell className="font-medium">
                        {booking.listing?.title || "N/A"}
                      </TableCell>
                      <TableCell>{booking.tourist?.name || "N/A"}</TableCell>
                      <TableCell>
                        {new Date(booking.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            bookingColor[booking.status as BookingStatus]
                          }
                        >
                          {booking.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {booking.payment?.amount?.toFixed(2) || "N/A"}Tk
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
