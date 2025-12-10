/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useUpdateBookingStatusMutation } from "@/redux/features/booking/bookingApi";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useGetGuideBookingsQuery } from "@/redux/features/listing/listingApi";

const getStatusColor = (status: string) => {
  switch (status) {
    case "PAID":
      return "bg-green-500 text-white";
    case "UNPAID":
      return "bg-yellow-500 text-white";
    case "CANCELLED":
      return "bg-gray-500 text-white";
    case "FAILED":
      return "bg-red-500 text-white";
    case "REFUNDED":
      return "bg-blue-500 text-white";
    default:
      return "bg-muted text-foreground";
  }
};

const Pending = () => {
  const { data, isLoading, isError, refetch } = useGetGuideBookingsQuery({});
  const [updateStatus] = useUpdateBookingStatusMutation();

  const bookings = (data?.data || []).filter(
    (booking: any) => booking.status === "PENDING"
  );

  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    try {
      await updateStatus({ bookingId, status: newStatus }).unwrap();
      toast.success("Booking status updated!");
      refetch();
    } catch (error: any) {
      toast.error("Failed to update booking status");
    }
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
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-destructive">Failed to load data!</p>
          <Button className="mt-4" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Pending Requests</h1>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tour</TableHead>
              <TableHead>Tourist</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Booking Status</TableHead>
              <TableHead>Payment Status</TableHead>
              <TableHead>Amount</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {bookings.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-4">
                  No pending bookings found
                </TableCell>
              </TableRow>
            )}

            {bookings.map((booking: any) => (
              <TableRow key={booking._id}>
                <TableCell>{booking.listing?.title || "N/A"}</TableCell>
                <TableCell>{booking.tourist?.name || "N/A"}</TableCell>
                <TableCell>
                  {booking.date
                    ? new Date(booking.date).toLocaleDateString()
                    : "N/A"}
                </TableCell>
                <TableCell>{booking.time || "N/A"}</TableCell>

                <TableCell>
                  <Select
                    defaultValue={booking.status}
                    onValueChange={(value) =>
                      handleStatusChange(booking._id, value)
                    }
                  >
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PENDING">PENDING</SelectItem>
                      <SelectItem value="CONFIRMED">CONFIRMED</SelectItem>
                      <SelectItem value="CANCELLED">CANCELLED</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>

                <TableCell>
                  {booking.payment?.status ? (
                    <Badge
                      className={`px-3 py-1 ${getStatusColor(
                        booking.payment.status
                      )}`}
                    >
                      {booking.payment.status}
                    </Badge>
                  ) : (
                    <span>N/A</span>
                  )}
                </TableCell>

                <TableCell>{booking.payment?.amount || "N/A"} Tk</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Pending;
