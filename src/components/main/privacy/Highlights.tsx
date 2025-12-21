import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Lock, Users, Clock } from "lucide-react";

const Highlights = () => {
  return (
    <div className="container mx-auto px-5 mt-20">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card className="shadow-none border">
          <CardContent className="flex flex-col items-center text-center">
            <div className="bg-primary/10 p-5 rounded-full mb-4">
              <ShieldCheck className="h-7 w-7 text-primary" />
            </div>
            <h4 className="text-lg font-semibold mb-2">Data Protection</h4>
            <p className="text-muted-foreground text-sm">
              We use strong security measures to protect your personal data.
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-none border">
          <CardContent className="flex flex-col items-center text-center">
            <div className="bg-primary/10 p-5 rounded-full mb-4">
              <Lock className="h-7 w-7 text-primary" />
            </div>
            <h4 className="text-lg font-semibold mb-2">Secure Payments</h4>
            <p className="text-muted-foreground text-sm">
              All payment information is encrypted and never stored on our
              servers.
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-none border">
          <CardContent className="flex flex-col items-center text-center">
            <div className="bg-primary/10 p-5 rounded-full mb-4">
              <Users className="h-7 w-7 text-primary" />
            </div>
            <h4 className="text-lg font-semibold mb-2">
              Minimal Data Collection
            </h4>
            <p className="text-muted-foreground text-sm">
              We only collect information necessary to provide you with a great
              experience.
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-none border">
          <CardContent className="flex flex-col items-center text-center">
            <div className="bg-primary/10 p-5 rounded-full mb-4">
              <Clock className="h-7 w-7 text-primary" />
            </div>
            <h4 className="text-lg font-semibold mb-2">24/7 Privacy Support</h4>
            <p className="text-muted-foreground text-sm">
              Contact our support team anytime with privacy-related concerns.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Highlights;
