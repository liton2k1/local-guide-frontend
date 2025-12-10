import { Button } from "@/components/ui/button";
import Link from "next/link";

const CTA = () => {
  return (
    <div className="container mx-auto px-5 my-20 text-center">
      <h2 className="text-3xl font-semibold mb-4">
        Ready to Explore Bangladesh?
      </h2>
      <p className="text-muted-foreground mb-6">
        Find your perfect guide and start your journey today.
      </p>
      <Link href="/guides">
        <Button size="lg">Explore Tour</Button>
      </Link>
    </div>
  );
};

export default CTA;
