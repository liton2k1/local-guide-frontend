"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { XCircle, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function PaymentFailedPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const transactionId = searchParams.get("transactionId");
  const message = searchParams.get("message");
  const error = searchParams.get("error");

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-background to-muted/20">
      <div className="container mx-auto px-5 py-20">
        <Card className="max-w-md mx-auto shadow-none">
          <CardContent className="text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle className="w-12 h-12 text-red-600" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Payment Failed</h2>
            <p className="text-muted-foreground mb-6">
              {message || "Unfortunately, your payment could not be processed."}
            </p>

            {error && (
              <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
                  <div className="text-left">
                    <p className="text-sm font-medium text-red-800 dark:text-red-300 mb-1">
                      Error Details
                    </p>
                    <p className="text-sm text-red-700 dark:text-red-400">
                      {error}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {transactionId && (
              <div className="bg-muted p-4 rounded-lg mb-6 text-left">
                <p className="text-sm text-muted-foreground mb-1">
                  Reference ID
                </p>
                <p className="font-mono font-semibold text-sm">
                  {transactionId}
                </p>
              </div>
            )}

            <div className="space-y-3">
              <Button className="w-full h-12" onClick={() => router.back()}>
                Try Again
              </Button>
              <Link href="/tour" className="block">
                <Button variant="outline" className="w-full h-12">
                  Back to Tour
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
