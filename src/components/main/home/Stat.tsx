"use client";

import CountUp from "react-countup";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { label: "Active Guides", value: 2500, suffix: "+" },
  { label: "Cities Covered", value: 150, suffix: "+" },
  { label: "Happy Tourists", value: 50000, suffix: "+" },
  { label: "Avg Rating", value: 4.9, suffix: "/5", decimals: 1 },
];

const Stat = () => {
  return (
    <div className="container mx-auto px-5 mt-20">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {stats.map((stat, idx) => (
          <Card key={idx} className="shadow-none relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-primary/5 to-transparent dark:from-primary/20 dark:via-primary/10 dark:to-transparent"></div>

            <CardContent className="p-5 text-center relative z-10">
              <div className="text-3xl font-bold bg-linear-to-br from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                <CountUp
                  end={stat.value}
                  duration={2}
                  decimals={stat.decimals || 0}
                  separator=","
                />
                {stat.suffix}
              </div>

              <div className="text-muted-foreground mt-1">
                {stat.label}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Stat;