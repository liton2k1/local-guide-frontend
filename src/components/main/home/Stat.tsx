import { Card, CardContent } from "@/components/ui/card";

const Stat = () => {
  return (
    <div className="container mx-auto px-5 mt-20">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {[
          { label: "Active Guides", value: "2,500+" },
          { label: "Cities Covered", value: "150+" },
          { label: "Happy Tourists", value: "50,000+" },
          { label: "Avg Rating", value: "4.9/5" },
        ].map((stat, idx) => (
          <Card key={idx} className="shadow-none">
            <CardContent className="p-5 text-center">
              <div className="text-3xl font-bold text-primary">
                {stat.value}
              </div>
              <div className="text-muted-foreground mt-1">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Stat;
