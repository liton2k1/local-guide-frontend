/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const Success = () => {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "failed">(
    "loading"
  );

  // Get the correct parameter names from your URL
  const transactionId = searchParams.get("transactionId");
  const message = searchParams.get("message");
  const amount = searchParams.get("amount");
  const paymentStatus = searchParams.get("status");

  useEffect(() => {
    // Check if payment was successful
    if (paymentStatus === "success" && transactionId) {
      setStatus("success");
    } else {
      setStatus("failed");
    }
  }, [paymentStatus, transactionId]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-background to-muted/20">
        <div className="container mx-auto px-5 py-20">
          <Card className="max-w-md mx-auto shadow-lg">
            <CardContent className="p-8 text-center">
              <Loader2 className="w-16 h-16 mx-auto mb-4 animate-spin text-primary" />
              <h2 className="text-2xl font-bold mb-2">Verifying Payment...</h2>
              <p className="text-muted-foreground">
                Please wait while we confirm your payment.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-background to-muted/20">
        <div className="container mx-auto px-5 py-20">
          <Card className="max-w-lg mx-auto shadow-none">
            <CardContent className="p-8">
              {/* Success Icon */}
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold mb-2">
                  Payment Successful! 🎉
                </h2>
                <p className="text-muted-foreground">
                  {message
                    ? decodeURIComponent(message)
                    : "Your payment has been processed successfully."}
                </p>
              </div>

              <Separator className="my-6" />

              {/* Payment Details */}
              <div className="space-y-4">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm text-muted-foreground">
                      Transaction ID
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 text-xs"
                      onClick={() => {
                        if (transactionId) {
                          navigator.clipboard.writeText(transactionId);
                          alert("Transaction ID copied!");
                        }
                      }}
                    >
                      Copy
                    </Button>
                  </div>
                  <p className="font-mono font-semibold text-sm break-all">
                    {transactionId}
                  </p>
                </div>

                <div className="flex justify-between items-center p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <span className="text-muted-foreground">Amount Paid</span>
                  <span className="text-2xl font-bold text-primary">
                    {amount} Tk
                  </span>
                </div>

                <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
                  <span className="text-muted-foreground">Payment Status</span>
                  <span className="font-semibold text-green-600 uppercase">
                    {paymentStatus}
                  </span>
                </div>

                <div className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
                  <span className="text-muted-foreground">Date & Time</span>
                  <span className="font-semibold">
                    {new Date().toLocaleString()}
                  </span>
                </div>
              </div>

              <Separator className="my-6" />

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link href="/dashboard/tourist/my-trips">
                  <Button className="w-full h-12 text-base">
                    View My Bookings
                  </Button>
                </Link>
                {/* <Button
                  variant="ghost"
                  className="w-full h-12 text-base"
                  onClick={() => window.print()}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Receipt
                </Button> */}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }
};
export default Success;
