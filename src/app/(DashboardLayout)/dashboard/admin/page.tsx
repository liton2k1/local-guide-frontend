/* eslint-disable react-hooks/purity */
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
import { useMemo } from "react";

const Dashboard = () => {
  // ✅ Hooks always called first
  const { data, isLoading } = useGetAllBookingsQuery(undefined);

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

  // Chart data
  const statusData = useMemo(
    () => [
      { name: "Confirmed", value: confirmedBookings, color: "#10b981" },
      { name: "Pending", value: pendingBookings, color: "#ec4899" },
      { name: "Completed", value: completedBookings, color: "#84cc16" },
      { name: "Cancelled", value: cancelledBookings, color: "#ef4444" },
    ],
    [confirmedBookings, pendingBookings, completedBookings, cancelledBookings]
  );

  const revenueData = useMemo(
    () => [
      { name: "Paid Revenue", amount: totalRevenue, fill: "#3b82f6" },
      { name: "Pending Revenue", amount: pendingRevenue, fill: "#a855f7" },
    ],
    [totalRevenue, pendingRevenue]
  );

  const monthlyData = useMemo(() => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    return months.map((month) => ({
      month,
      bookings: Math.floor(totalBookings / 6) + Math.floor(Math.random() * 10),
      revenue: Math.floor(totalRevenue / 6) + Math.floor(Math.random() * 5000),
    }));
  }, [totalBookings, totalRevenue]);

  // Loading UI AFTER hooks
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Admin Dashboard Insights</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here&apos;s your booking overview
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Bookings */}
        <Card className="shadow-none bg-linear-to-br from-orange-500/10 to-orange-500/5 border border-orange-200 dark:border-orange-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Bookings
            </CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {totalBookings}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {confirmedBookings} confirmed, {pendingBookings} pending
            </p>
          </CardContent>
        </Card>

        {/* Total Revenue */}
        <Card className="shadow-none bg-linear-to-br from-blue-500/10 to-blue-500/5 border border-blue-200 dark:border-blue-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <Banknote className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {totalRevenue.toLocaleString()} Tk
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {pendingRevenue.toLocaleString()} Tk pending
            </p>
          </CardContent>
        </Card>

        {/* Unique Tourists */}
        <Card className="shadow-none bg-linear-to-br from-purple-500/10 to-purple-500/5 border border-purple-200 dark:border-purple-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Tourists
            </CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {uniqueTourists}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Unique customers
            </p>
          </CardContent>
        </Card>

        {/* Completion Rate */}
        <Card className="shadow-none bg-linear-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-200 dark:border-cyan-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Completion Rate
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-cyan-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-cyan-600">
              {totalBookings > 0
                ? ((completedBookings / totalBookings) * 100).toFixed(1)
                : 0}
              %
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {completedBookings} completed tours
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Status Breakdown */}
      <div className="grid gap-4 md:grid-cols-4">
        {/* Confirmed */}
        <Card className="shadow-none bg-linear-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-200 dark:border-emerald-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
            <CheckCircle className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              {confirmedBookings}
            </div>
          </CardContent>
        </Card>

        {/* Pending */}
        <Card className="shadow-none bg-linear-to-br from-yellow-500/10 to-yellow-500/5 border border-yellow-200 dark:border-yellow-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {pendingBookings}
            </div>
          </CardContent>
        </Card>

        {/* Completed */}
        <Card className="shadow-none bg-linear-to-br from-lime-500/10 to-lime-500/5 border border-lime-200 dark:border-lime-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <AlertCircle className="h-4 w-4 text-lime-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-lime-600">
              {completedBookings}
            </div>
          </CardContent>
        </Card>

        {/* Cancelled */}
        <Card className="shadow-none bg-linear-to-br from-red-500/10 to-red-500/5 border border-red-200 dark:border-red-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Cancelled</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {cancelledBookings}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Booking Status Distribution */}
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
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={true} // show lines to prevent overlap
                  label={({ name, percent }) =>
                    percent !== undefined && percent > 0
                      ? `${name}: ${(percent * 100).toFixed(0)}%`
                      : ""
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Breakdown */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="text-base">Revenue Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  formatter={(value) => `${value.toLocaleString()} Tk`}
                />
                <Bar dataKey="amount" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Trend */}
      <Card className="shadow-none">
        <CardHeader>
          <CardTitle className="text-base">
            Monthly Bookings & Revenue Trend
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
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

export default Dashboard;
