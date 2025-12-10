/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useGetMyBookingsQuery } from "@/redux/features/booking/bookingApi";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, CreditCard, CheckCircle, XCircle } from "lucide-react";
import Link from "next/link";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

const COLORS = ["#6366f1", "#22c55e", "#ef4444", "#f59e0b"];

const Dashboard = () => {
  const { data, isLoading, isError } = useGetMyBookingsQuery(undefined);
  const bookings = data?.data || [];
  console.log("booking ==>", bookings)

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

  // =============== CHART DATA GENERATION ===============
  const statusData = [
    {
      name: "Confirmed",
      value: bookings.filter((b: any) => b.status === "CONFIRMED").length,
    },
    {
      name: "Pending",
      value: bookings.filter((b: any) => b.status === "PENDING").length,
    },
    {
      name: "Cancelled",
      value: bookings.filter((b: any) => b.status === "CANCELLED").length,
    },
  ];

  const spendingData = bookings.map((b: any) => ({
    date: b.date,
    amount: b.payment?.amount || 0,
  }));

  // Group bookings per month
  const monthlyBookings: Record<string, number> = {};
  bookings.forEach((b: any) => {
    const month = new Date(b.date).toLocaleString("en-US", { month: "short" });
    monthlyBookings[month] = (monthlyBookings[month] || 0) + 1;
  });

  const monthlyData = Object.keys(monthlyBookings).map((month) => ({
    month,
    bookings: monthlyBookings[month],
  }));

  // =====================================================

  return (
    <div className="container mx-auto px-5 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">My Insights</h1>
      </div>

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
          {/* ---------- Stats ---------- */}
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

          {/* ---------- Charts Section ---------- */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pie Chart */}
            <Card className="shadow-none">
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold mb-4">Booking Status</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={90}
                      label
                    >
                      {statusData.map((_, index) => (
                        <Cell
                          key={index}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Spending Over Time */}
            <Card className="shadow-none">
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold mb-4">
                  Spending Over Time
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={spendingData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="amount" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Bookings Per Month */}
            <Card className="shadow-none">
              <CardContent className="p-4">
                <h3 className="text-lg font-semibold mb-4">
                  Bookings Per Month
                </h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="bookings" fill="#6366f1" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
