"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { XCircle } from "lucide-react";
import Link from "next/link";

const Cancel = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const transactionId = searchParams.get("transactionId");
  const message = searchParams.get("message");

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-background to-muted/20">
      <div className="container mx-auto px-5 py-20">
        <Card className="max-w-md mx-auto shadow-none">
          <CardContent className="text-center">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <XCircle className="w-12 h-12 text-orange-600" />
            </div>
            <h2 className="text-3xl font-bold mb-2">Payment Cancelled</h2>
            <p className="text-muted-foreground mb-6">
              {message
                ? decodeURIComponent(message)
                : "You have cancelled the payment process."}
            </p>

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
              <Link href="/tour">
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
};

export default Cancel;
