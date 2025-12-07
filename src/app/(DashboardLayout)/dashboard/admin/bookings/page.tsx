/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetAllBookingsQuery } from "@/redux/features/booking/bookingApi";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreHorizontal, Trash2 } from "lucide-react";
import Link from "next/link";

type PaymentStatus = "PAID" | "UNPAID" | "CANCELLED" | "FAILED" | "REFUNDED";

type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";

const paymentColor: Record<PaymentStatus, string> = {
  PAID: "bg-green-600 text-white",
  UNPAID: "bg-yellow-500 text-white",
  CANCELLED: "bg-red-600 text-white",
  FAILED: "bg-red-500 text-white",
  REFUNDED: "bg-purple-600 text-white",
};

const bookingColor: Record<BookingStatus, string> = {
  PENDING: "bg-gray-500 text-white",
  CONFIRMED: "bg-blue-600 text-white",
  CANCELLED: "bg-red-600 text-white",
  COMPLETED: "bg-green-700 text-white",
};

const BookingsPage = () => {
  const { data, isLoading, isError } = useGetAllBookingsQuery(undefined);
  // const bookings = data?.data || [];

  // console.log("Booking ===>", data);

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
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-destructive">Failed to load data !</p>
          <Button className="mt-4" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  // Filter only confirmed bookings
  const bookings = (data?.data || []).filter(
    (booking: any) => booking.status === "CONFIRMED"
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Bookings</h1>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Listing</TableHead>
              <TableHead>Tourist</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Booking Status</TableHead>
              <TableHead>Payment Status</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead className="text-end">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {bookings.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-4">
                  No confirmed bookings found
                </TableCell>
              </TableRow>
            )}

            {bookings.map((booking: any) => {
              const paymentStatus = booking.payment?.status as PaymentStatus;
              const bookingStatus = booking.status as BookingStatus;

              return (
                <TableRow key={booking._id}>
                  <TableCell>{booking.listing?.title || "N/A"}</TableCell>
                  <TableCell>{booking.tourist?.name || "N/A"}</TableCell>
                  <TableCell>{booking.date}</TableCell>
                  <TableCell>
                    {booking.time
                      ? new Date(
                          `1970-01-01T${booking.time}Z`
                        ).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "-"}
                  </TableCell>

                  {/* Booking Status Badge */}
                  <TableCell>
                    <Badge
                      className={`${
                        bookingColor[bookingStatus] || "bg-gray-500 text-white"
                      }`}
                    >
                      {bookingStatus}
                    </Badge>
                  </TableCell>

                  {/* Payment Status Badge */}
                  <TableCell>
                    <Badge
                      className={`${
                        paymentColor[paymentStatus] || "bg-gray-500 text-white"
                      }`}
                    >
                      {paymentStatus || "N/A"}
                    </Badge>
                  </TableCell>

                  <TableCell>{booking.payment?.amount || "N/A"}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <Link href="/">
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                        </Link>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default BookingsPage;
