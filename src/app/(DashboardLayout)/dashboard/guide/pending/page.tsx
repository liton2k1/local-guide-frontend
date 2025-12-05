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

import {
  useGetAllBookingsQuery,
  useUpdateBookingStatusMutation,
} from "@/redux/features/booking/bookingApi";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { toast } from "sonner";

const Pending = () => {
  const { data, isLoading, isError, refetch } = useGetAllBookingsQuery({});
  const [updateStatus] = useUpdateBookingStatusMutation();

  if (isLoading) return <p>Loading bookings...</p>;
  if (isError) return <p>Something went wrong!</p>;

  // show only confirmed bookings
  const bookings = (data?.data || []).filter(
    (booking: any) => booking.status === "PENDING"
  );

  // handler for update
  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    try {
      await updateStatus({ bookingId, status: newStatus }).unwrap();
      toast.success("Booking status updated!");
      refetch();
    } catch (error: any) {
      toast.error("Failed to update booking status");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Confirmed Bookings</h1>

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
                  No confirmed bookings found
                </TableCell>
              </TableRow>
            )}

            {bookings.map((booking: any) => (
              <TableRow key={booking._id}>
                <TableCell>{booking.tour?.title || "N/A"}</TableCell>
                <TableCell>{booking.tourist?.name || "N/A"}</TableCell>
                <TableCell>{booking.date}</TableCell>
                <TableCell>{booking.time}</TableCell>

                {/* 🔥 ShadCN SELECT Dropdown */}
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
                      <SelectItem value="CANCELED">CANCELED</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>

                <TableCell>{booking.payment?.status || "N/A"}</TableCell>
                <TableCell>{booking.payment?.amount || "N/A"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Pending;
