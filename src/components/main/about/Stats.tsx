import { Card, CardContent } from "@/components/ui/card";
import { Users, Map, Star, CheckCircle } from "lucide-react";

const Stats = () => {
  const stats = [
    {
      num: "150+",
      label: "Verified Guides",
      icon: Users,
    },
    {
      num: "12,000+",
      label: "Tours Completed",
      icon: CheckCircle,
    },
    {
      num: "4.8 ★",
      label: "Average Rating",
      icon: Star,
    },
    {
      num: "30+",
      label: "Cities Covered",
      icon: Map,
    },
  ];

  return (
    <div className="container mx-auto px-5 mt-20">
      <h2 className="text-3xl text-center font-semibold mb-8">Our Impact</h2>
      <p className="text-center text-muted-foreground max-w-2xl mx-auto mt-3 mb-8">
        Trusted by travelers and guides alike, we’re building meaningful
        connections and unforgettable experiences across destinations.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-center">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={i} className="shadow-none">
              <CardContent className="flex flex-col items-center gap-3">
                <div className="bg-primary/10 p-5 rounded-full">
                  <Icon className="h-7 w-7 text-primary" />
                </div>

                <h3 className="text-primary text-3xl font-bold">{stat.num}</h3>

                <p className="text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Stats;
