import { Button } from "@/components/ui/button";
import Link from "next/link";

const Stat = () => {
  return (
    <div className="container mx-auto px-5">
      <div className="bg-accent/40 border rounded-xl px-5 py-10 text-center">
        <h3 className="text-2xl font-semibold mb-3">Still Have Questions?</h3>
        <p className="text-muted-foreground max-w-xl mx-auto mb-5">
          Our support team is always ready to assist you before, during, and
          after your trip.
        </p>

        <div className="space-x-5">
          <Link href="/contact">
            <Button variant="outline" className="w-full md:w-auto mt-5">
              Contact Support
            </Button>
          </Link>
          <Link href="/tour">
            <Button className="w-full md:w-auto mt-5">Browse Tours</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Stat;
