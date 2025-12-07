"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Hero = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative overflow-hidden bg-linear-to-b to-secondary py-20">
      {/* Gradient Blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-primary opacity-10 dark:opacity-20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-1/4 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-secondary opacity-10 dark:opacity-20 blur-3xl rounded-full"></div>
      </div>

      <div className="container mx-auto px-5 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-linear-to-r from-foreground via-foreground/80 to-foreground/60 bg-clip-text text-transparent">
              Discover Hidden Gems with
            </span>
            <span className="block mt-2 bg-linear-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
              Local Expert Guides
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect with passionate local guides for authentic experiences. Book
            tours or become a guide today.
          </p>
        </div>

        {/* Search Bar */}
        <Card className="max-w-xl mx-auto shadow-none">
          <CardContent className="p-5">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Where are you going?"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button size="lg">Search</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Hero;
