/* eslint-disable @typescript-eslint/no-explicit-any */
// src/components/booking/BookingDialog.tsx
"use client";

import { useState } from "react";
import { useCreateBookingMutation } from "@/redux/features/booking/bookingApi";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Clock, Loader2, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface BookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  listingId: string;
  listingTitle: string;
  fee: number;
}

const BookingDialog = ({
  open,
  onOpenChange,
  listingId,
  listingTitle,
  fee,
}: BookingDialogProps) => {
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState("");
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [createBooking, { isLoading }] = useCreateBookingMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !time) {
      toast.error("Please select both date and time");
      return;
    }

    try {
      const formattedDate = format(date, "yyyy-MM-dd");

      const result = await createBooking({
        listing: listingId,
        date: formattedDate,
        time: time,
      }).unwrap();

      toast.success("Booking created successfully! Redirecting to payment...");

      if (result?.data?.paymentUrl) {
        window.location.href = result.data.paymentUrl;
      } else {
        toast.error("Payment URL not found");
      }

      onOpenChange(false);
      setDate(undefined);
      setTime("");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create booking");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Book Your Tour</DialogTitle>
          <DialogDescription>
            Reserve your spot for {listingTitle}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6 py-4">
            {/* Date Selection */}
            <div className="space-y-2">
              <Label>Select Date</Label>

              <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    onClick={() => setPopoverOpen(true)}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>

                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(selectedDate) => {
                      setDate(selectedDate);
                      setPopoverOpen(false);
                    }}
                    disabled={(day) => day < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Time Selection */}
            <div className="space-y-2">
              <Label htmlFor="time">Select Time</Label>
              <div className="relative">
                <Clock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            {/* Booking Summary */}
            <div className="rounded-lg bg-muted p-4 space-y-2">
              <h4 className="font-semibold mb-3">Booking Summary</h4>

              <div className="flex justify-between">
                <span className="text-muted-foreground">Tour Fee</span>
                <span className="font-semibold">{fee} Tk</span>
              </div>

              {date && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Date</span>
                  <span className="font-semibold">{format(date, "PPP")}</span>
                </div>
              )}

              {time && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time</span>

                  <span className="font-semibold">
                    {new Date(`1970-01-01T${time}:00`).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              )}

              <div className="pt-3 mt-3 border-t flex justify-between">
                <span className="font-semibold">Total Amount</span>
                <span className="font-bold text-lg text-primary">{fee} Tk</span>
              </div>
            </div>

            {/* Payment Info */}
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
              <div className="flex items-start gap-3">
                <CreditCard className="h-5 w-5 text-primary mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-primary mb-1">
                    Secure Payment
                  </p>
                  <p className="text-muted-foreground">
                    You will be redirected to a secure payment gateway to
                    complete your booking.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>

            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="mr-2 h-4 w-4" />
                  Proceed to Payment
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
export default BookingDialog;
