import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Star } from "lucide-react";
import Image from "next/image";

const Featured = () => {
  const featuredGuides = [
    {
      id: 1,
      name: "Sarah Johnson",
      specialty: "Historical Tours",
      rating: 4.9,
      tours: 127,
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      price: "$45/hour",
    },
    {
      id: 2,
      name: "Miguel Rodriguez",
      specialty: "Food & Culture",
      rating: 5.0,
      tours: 203,
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      price: "$55/hour",
    },
    {
      id: 3,
      name: "Yuki Tanaka",
      specialty: "Adventure Tours",
      rating: 4.8,
      tours: 89,
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      price: "$60/hour",
    },
  ];
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Top Rated Guides</h2>
          <p className="text-muted-foreground">
            Meet our most experienced and loved local experts
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {featuredGuides.map((guide) => (
            <Card key={guide.id} className="overflow-hidden shadow-none p-5">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={guide.image}
                  alt={guide.name}
                    // fill
                  height={200}
                  width={200}
                  className="w-full h-full hover:scale-110 transition-transform duration-300"
                />
                <Badge className="absolute top-4 right-4 bg-background/95 backdrop-blur">
                  <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                  {guide.rating}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle>{guide.name}</CardTitle>
                <CardDescription className="text-primary">
                  {guide.specialty}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <span>{guide.tours} tours completed</span>
                  <span className="font-semibold text-foreground">
                    {guide.price}
                  </span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">View Profile</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Featured;
