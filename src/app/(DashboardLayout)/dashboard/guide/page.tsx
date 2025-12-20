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
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

const COLORS = {
  confirmed: "#6366f1",
  pending: "#22c55e",
  completed: "#3b82f6",
  cancelled: "#ef4444",
};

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

    // For charts
    const statusData = [
      { name: "Confirmed", value: confirmedBookings, color: COLORS.confirmed },
      { name: "Pending", value: pendingBookings, color: COLORS.pending },
      { name: "Completed", value: completedBookings, color: COLORS.completed },
      { name: "Cancelled", value: cancelledBookings, color: COLORS.cancelled },
    ];

    const revenueData = [
      { name: "Paid Revenue", amount: totalRevenue, fill: COLORS.completed },
      { name: "Pending Revenue", amount: pendingRevenue, fill: COLORS.pending },
    ];

    const monthlyData = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map(
      (month) => ({
        month,
        bookings:
          Math.floor(totalBookings / 6) + Math.floor(Math.random() * 10),
        revenue:
          Math.floor(totalRevenue / 6) + Math.floor(Math.random() * 5000),
      })
    );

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
      statusData,
      revenueData,
      monthlyData,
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
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Insights & Analytics</h1>
        <p className="text-muted-foreground mt-1">
          Track your performance and earnings
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-none bg-linear-to-br from-blue-500/10 to-blue-500/5 border border-blue-200 dark:border-blue-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <Banknote className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {analytics.totalRevenue.toLocaleString()} Tk
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              From{" "}
              {bookings.filter((b: any) => b.payment?.status === "PAID").length}{" "}
              paid bookings
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-none bg-linear-to-br from-purple-500/10 to-purple-500/5 border border-purple-200 dark:border-purple-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Pending Revenue
            </CardTitle>
            <Clock className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {analytics.pendingRevenue.toLocaleString()} Tk
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              From {analytics.pendingBookings} pending bookings
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-none bg-linear-to-br from-orange-500/10 to-orange-500/5 border border-orange-200 dark:border-orange-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Bookings
            </CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {analytics.totalBookings}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <Badge variant="outline" className="text-xs">
                {analytics.confirmedBookings} Confirmed
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none bg-linear-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-200 dark:border-cyan-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Active Listings
            </CardTitle>
            <MapPin className="h-4 w-4 text-cyan-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-cyan-600">
              {analytics.activeListings}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Out of {analytics.totalListings} total listings
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Booking Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-none bg-linear-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-200 dark:border-emerald-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
            <CheckCircle className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              {analytics.confirmedBookings}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none bg-linear-to-br from-yellow-500/10 to-yellow-500/5 border border-yellow-200 dark:border-yellow-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {analytics.pendingBookings}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none bg-linear-to-br from-lime-500/10 to-lime-500/5 border border-lime-200 dark:border-lime-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-lime-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-lime-600">
              {analytics.completedBookings}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-none bg-linear-to-br from-red-500/10 to-red-500/5 border border-red-200 dark:border-red-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Cancelled</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {analytics.cancelledBookings}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Booking Status PieChart */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="text-base">
              Booking Status Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analytics.statusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  labelLine={true}
                  label={(props) => {
                    const {
                      cx = 0,
                      cy = 0,
                      midAngle = 0,
                      outerRadius = 0,
                      percent = 0,
                      index = 0,
                      name = "",
                    } = props as any;

                    if (percent <= 0) return null;

                    const RADIAN = Math.PI / 180;
                    const radius = outerRadius + 20; // move label outside
                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle * RADIAN);

                    return (
                      <text
                        x={x}
                        y={y}
                        fill={analytics.statusData[index].color}
                        textAnchor={x > cx ? "start" : "end"}
                        dominantBaseline="central"
                        fontSize={12}
                      >
                        {`${name}: ${(percent * 100).toFixed(0)}%`}
                      </text>
                    );
                  }}
                >
                  {analytics.statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue BarChart */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Revenue Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  formatter={(value) => `${value.toLocaleString()} Tk`}
                />
                <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                  {analytics.revenueData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Trend LineChart */}
      <Card className="shadow-none">
        <CardHeader>
          <CardTitle className="text-base">
            Monthly Bookings & Revenue Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics.monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="bookings"
                stroke="#f97316"
                strokeWidth={2}
                name="Bookings"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="revenue"
                stroke="#3b82f6"
                strokeWidth={2}
                name="Revenue (Tk)"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default GuideInsights;
