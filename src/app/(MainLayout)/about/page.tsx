import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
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
              <Button variant="outline" className="mt-6" size="lg">
                Book a Tour
              </Button>
            </Link>
            <Link href="/register">
              <Button className="mt-6" size="lg">
                Become a Guide
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* What We Offer */}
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

      {/* Stats Section */}
      <div className="container mx-auto px-5 mt-20">
        <h2 className="text-3xl text-center font-semibold mb-8">Our Impact</h2>
        <div className="bg-accent py-20 rounded-xl text-center">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: "150+", label: "Verified Guides" },
              { num: "12,000+", label: "Tours Completed" },
              { num: "4.8★", label: "Average Rating" },
              { num: "30+", label: "Cities Covered" },
            ].map((stat, i) => (
              <div key={i}>
                <h3 className="text-3xl font-bold">{stat.num}</h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="container mx-auto px-5 mt-20">
        <h2 className="text-3xl font-semibold text-center mb-10">
          What Travelers Say
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Our guide made Old Dhaka come alive — truly unforgettable!",
            "One of the best experiences I’ve had in Bangladesh. Felt very safe and welcomed.",
            "Very knowledgeable guides. It felt like traveling with a friend!",
          ].map((review, i) => (
            <Card
              key={i}
              className="shadow-none border p-6 text-sm text-muted-foreground"
            >
              {review}
            </Card>
          ))}
        </div>
      </div>

      {/* CTA */}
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
    </div>
  );
}
