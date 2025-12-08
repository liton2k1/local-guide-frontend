import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Languages, Briefcase } from "lucide-react";
import Image from "next/image";

const Guide = () => {
  const featuredGuides = [
    {
      id: 1,
      name: "Sarah Johnson",
      Expertise: "Historical Tours",
      location: "Dhaka, Bangladesh",
      Languages: "Bangla, English",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      rating: 4.9,
    },
    {
      id: 2,
      name: "Imran Hossain",
      Expertise: "Nature & Wildlife",
      location: "Sylhet, Bangladesh",
      Languages: "Bangla, English",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      rating: 4.8,
    },
    {
      id: 3,
      name: "Aisha Rahman",
      Expertise: "Cultural Heritage",
      location: "Chittagong, Bangladesh",
      Languages: "Bangla, English, Hindi",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      rating: 5.0,
    },
  ];

  return (
    <div className="container mx-auto px-5 mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Top Rated Guides</h2>
        <p className="text-muted-foreground">
          Meet our most experienced and loved local experts
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {featuredGuides.map((guide) => (
          <Card key={guide.id} className="overflow-hidden shadow-none p-0">
            {/* Guide Image */}
            <div className="h-64 overflow-hidden">
              <Image
                src={guide.image}
                alt={guide.name}
                width={400}
                height={400}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </div>

            {/* Header */}
            <CardHeader>
              <CardTitle>{guide.name}</CardTitle>
            </CardHeader>

            {/* Content */}
            <CardContent className="space-y-3 text-sm text-muted-foreground mb-5">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-primary" />
                {guide.Expertise}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{guide.location}</span>
              </div>

              <div className="flex items-center gap-2">
                <Languages className="w-4 h-4 text-primary" />
                <span>{guide.Languages}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Guide;
