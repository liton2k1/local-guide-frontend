"use client";

import { SearchX, Home, ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="max-w-2xl mx-auto w-full px-4">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-primary/20 rounded-full p-6 relative">
              <SearchX className="w-16 h-16 text-primary" strokeWidth={1.5} />
              <Compass
                className="w-8 h-8 text-primary/60 absolute -bottom-2 -right-2 animate-spin"
                style={{ animationDuration: "3s" }}
              />
            </div>
          </div>

          <h1 className="text-8xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Page Not Found
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
            Oops! The page you&apos;re looking for seems to have wandered off
            the map. Let&apos;s get you back on track.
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

export default NotFound;
