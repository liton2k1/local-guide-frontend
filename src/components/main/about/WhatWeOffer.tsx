import { Card, CardContent } from "@/components/ui/card";
import { BadgeCheck, Sparkles, ShieldCheck, Headphones } from "lucide-react";

const WhatWeOffer = () => {
  const offers = [
    {
      title: "Verified Local Guides",
      desc: "Each guide is identity-verified, trained, and skilled in storytelling and hospitality.",
      icon: BadgeCheck,
    },
    {
      title: "Customized Travel Experiences",
      desc: "Historical tours, food walks, nature adventures, cultural journeys — all tailored for you.",
      icon: Sparkles,
    },
    {
      title: "Transparent Pricing",
      desc: "No hidden charges. Pay securely and get exactly what you expect.",
      icon: ShieldCheck,
    },
    {
      title: "24/7 Customer Support",
      desc: "Our support team is always ready to help you before, during, and after your trip.",
      icon: Headphones,
    },
  ];

  return (
    <div className="container mx-auto px-5 mt-20">
      <h2 className="text-3xl font-semibold text-center mb-10">
        What We Offer
      </h2>
      <p className="text-center text-muted-foreground max-w-2xl mx-auto mt-3 mb-10">
        Thoughtfully designed services to ensure authentic experiences, comfort,
        and complete peace of mind throughout your journey.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {offers.map((item, i) => {
          const Icon = item.icon;
          return (
            <Card key={i} className="border shadow-none">
              <CardContent>
                <div className="bg-primary/10 p-5 rounded-full w-fit mx-auto mb-4">
                  <Icon className="h-7 w-7 text-primary" />
                </div>

                <h3 className="text-center font-semibold mb-2">{item.title}</h3>
                <p className="text-center text-muted-foreground text-sm">
                  {item.desc}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default WhatWeOffer;
