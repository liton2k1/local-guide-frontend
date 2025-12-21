import { Button } from "@/components/ui/button";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="bg-accent">
      <div className="container mx-auto px-5 text-center py-20">
        <h1 className="text-4xl font-bold mb-4">
          Connecting Travelers With Trusted Local Guides
        </h1>
        <p className="text-muted-foreground text-lg">
          Explore Bangladesh with verified experts who bring culture, history,
          and local stories to life.
        </p>
        <div className="space-x-5">
          <Link href="/tour">
            <Button
              variant="outline"
              className="w-full md:w-auto mt-5"
              size="lg"
            >
              Book a Tour
            </Button>
          </Link>
          <Link href="/register">
            <Button className="w-full md:w-auto mt-5" size="lg">
              Become a Guide
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
