import { Card, CardContent } from "@/components/ui/card";
import { Award, Shield, Users, Star } from "lucide-react";

const WhyChoose = () => {
  return (
    <div className="container mx-auto px-5 mt-20">
      <h2 className="text-3xl font-bold mb-12 text-center">
        Why Choose LocalGuide
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            icon: Shield,
            title: "Verified Guides",
            description:
              "All guides are thoroughly vetted and verified for your safety and quality experience",
          },
          {
            icon: Award,
            title: "Best Experiences",
            description:
              "Authentic local experiences curated by passionate guides who know their cities best",
          },
          {
            icon: Users,
            title: "Easy Booking",
            description:
              "Simple booking process with instant confirmation and flexible cancellation options",
          },
          {
            icon: Star,
            title: "Top Ratings",
            description:
              "Highly rated guides and tours to ensure you always have an excellent experience",
          },
        ].map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <Card key={idx} className="shadow-none bg-linear-to-t from-primary/10 via-background to-background border">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-br from-primary/20 via-primary/10 to-transparent rounded-full mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default WhyChoose;