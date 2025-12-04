import { Card, CardContent } from "@/components/ui/card";
import { Award, Shield, Users } from "lucide-react";


const WhyChoose = () => {
    return (
       <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Why Choose LocalGuide
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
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
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <Card key={idx} className="shadow-none">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    );
};

export default WhyChoose;