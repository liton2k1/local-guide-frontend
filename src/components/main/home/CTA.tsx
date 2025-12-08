import { Button } from "@/components/ui/button";
import Link from "next/link";

const CTA = () => {
  return (
    <section className="container mx-auto px-5 my-20">
      <div className="bg-primary p-10 rounded-lg text-white text-center">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Start Your Adventure?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Join thousands of travelers discovering authentic experiences with
          local guides
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/tour">
            <Button size="lg" variant="secondary">
              Book a Tour
            </Button>
          </Link>
          <Link href="/register">
            <Button size="lg" variant="secondary">
              Become a Guide
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
