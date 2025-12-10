import { Card, CardContent } from "@/components/ui/card";

const WhatWeOffer = () => {
  return (
    <div className="container mx-auto px-5 mt-20">
      <h2 className="text-3xl font-semibold text-center mb-10">
        What We Offer
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Verified Local Guides",
            desc: "Each guide is identity-verified, trained, and skilled in storytelling and hospitality.",
          },
          {
            title: "Customized Travel Experiences",
            desc: "Historical tours, food walks, nature adventures, cultural journeys — all tailored for you.",
          },
          {
            title: "Transparent Pricing",
            desc: "No hidden charges. Pay securely and get exactly what you expect.",
          },
        ].map((item, i) => (
          <Card key={i} className="border shadow-none">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default WhatWeOffer;
