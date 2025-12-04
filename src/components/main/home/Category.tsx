import { Card, CardContent } from "@/components/ui/card";
import { Award, MapPin, TrendingUp, Users } from "lucide-react";
import { useState } from "react";

const Category = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Tours", icon: MapPin },
    { id: "cultural", name: "Cultural", icon: Award },
    { id: "adventure", name: "Adventure", icon: TrendingUp },
    { id: "food", name: "Food Tours", icon: Users },
  ];
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 border-y bg-muted/30">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Explore by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.id}
                className={`cursor-pointer shadow-none ${
                  selectedCategory === category.id ? "border-primary" : ""
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <CardContent className="p-6 text-center">
                  <Icon
                    className={`w-8 h-8 mx-auto mb-3 ${
                      selectedCategory === category.id
                        ? "text-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                  <div className="font-semibold">{category.name}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Category;
