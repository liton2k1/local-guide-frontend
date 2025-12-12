"use client";

import { ShieldX, Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const Unauthorized = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="max-w-2xl mx-auto w-full">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-primary/20 rounded-full p-6">
              <ShieldX className="w-16 h-16 text-primary" strokeWidth={1.5} />
            </div>
          </div>
          <h1 className="text-7xl font-bold text-primary mb-4">403</h1>

          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Access Denied
          </h2>

          <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
            You don&apos;t have permission to access this page. Please contact
            your administrator if you believe this is a mistake.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => window.history.back()}
              variant="outline"
              className="flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </Button>

            <Button
              onClick={() => (window.location.href = "/")}
              className="flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              Go to Homepage
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Unauthorized;
