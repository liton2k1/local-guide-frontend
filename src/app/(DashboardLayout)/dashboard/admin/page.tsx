/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard Insights</h1>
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
      <div className="grid gap-4 md:grid-cols-4">
        {/* Confirmed */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Confirmed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <CheckCircle className="h-5 w-5 text-blue-600" />
              </div>
              <p className="text-2xl font-bold">{confirmedBookings}</p>
            </div>
          </CardContent>
        </Card>

        {/* Pending */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
              <p className="text-2xl font-bold">{pendingBookings}</p>
            </div>
          </CardContent>
        </Card>

        {/* Completed */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <AlertCircle className="h-5 w-5 text-green-600" />
              </div>
              <p className="text-2xl font-bold">{completedBookings}</p>
            </div>
          </CardContent>
        </Card>

        {/* Cancelled */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Cancelled</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <XCircle className="h-5 w-5 text-red-600" />
              </div>
              <p className="text-2xl font-bold">{cancelledBookings}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
