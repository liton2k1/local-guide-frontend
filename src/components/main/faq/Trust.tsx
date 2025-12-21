import { Card, CardContent } from "@/components/ui/card";
import { Clock, MapPin, ShieldCheck, Users } from "lucide-react";

const Trust = () => {
  return (
    <div className="container mx-auto px-5 my-20">
      <h3 className="text-3xl font-bold text-center mb-10">
        Why You Can Trust Us
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Verified Guides */}
        <Card className="shadow-none border">
          <CardContent className="flex flex-col items-center text-center">
            <div className="bg-primary/10 p-5 rounded-full mb-4">
              <Users className="h-7 w-7 text-primary" />
            </div>
            <h4 className="text-lg font-semibold mb-2">Verified Guides</h4>
            <p className="text-muted-foreground text-sm">
              All guides are carefully verified and reviewed.
            </p>
          </CardContent>
        </Card>

        {/* Secure Payments */}
        <Card className="shadow-none border">
          <CardContent className="flex flex-col items-center text-center">
            <div className="bg-primary/10 p-5 rounded-full mb-4">
              <ShieldCheck className="h-7 w-7 text-primary" />
            </div>
            <h4 className="text-lg font-semibold mb-2">Secure Payments</h4>
            <p className="text-muted-foreground text-sm">
              Safe and encrypted payments for peace of mind.
            </p>
          </CardContent>
        </Card>

        {/* 24/7 Support */}
        <Card className="shadow-none border">
          <CardContent className="flex flex-col items-center text-center">
            <div className="bg-primary/10 p-5 rounded-full mb-4">
              <Clock className="h-7 w-7 text-primary" />
            </div>
            <h4 className="text-lg font-semibold mb-2">24/7 Support</h4>
            <p className="text-muted-foreground text-sm">
              Assistance anytime, wherever your journey takes you.
            </p>
          </CardContent>
        </Card>

        {/* Cities Covered (New Item) */}
        <Card className="shadow-none border">
          <CardContent className="flex flex-col items-center text-center">
            <div className="bg-primary/10 p-5 rounded-full mb-4">
              <MapPin className="h-7 w-7 text-primary" />
            </div>
            <h4 className="text-lg font-semibold mb-2">Cities Covered</h4>
            <p className="text-muted-foreground text-sm">
              Explore trips in multiple cities with our experienced guides.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Trust;
