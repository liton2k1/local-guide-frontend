import { Button } from "@/components/ui/button";
import React from "react";

const CTA = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Start Your Adventure?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Join thousands of travelers discovering authentic experiences with
          local guides
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="secondary">
            Book a Tour
          </Button>
          <Button size="lg" variant="secondary">
            Become a Guide
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
