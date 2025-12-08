import { Card, CardContent } from "@/components/ui/card";
import {
  MapPin,
  TrendingUp,
  Building2,
  Landmark,
  Mountain,
  Waves,
  LucideProps,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ForwardRefExoticComponent, RefAttributes } from "react";

export type TCity = {
  id: number;
  name: string;
  country: string;
  tours: number;
  image: string;
  icon: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
  description: string;
};

const Featured = () => {
  const featuredCities = [
    {
      id: 1,
      name: "Dhaka",
      country: "Bangladesh",
      tours: 45,
      image:
        "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=500&q=80",
      icon: Building2,
      description: "Vibrant capital with rich history",
    },
    {
      id: 2,
      name: "Chittagong",
      country: "Bangladesh",
      tours: 32,
      image:
        "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=500&q=80",
      icon: Waves,
      description: "Port city with coastal beauty",
    },
    {
      id: 3,
      name: "Sylhet",
      country: "Bangladesh",
      tours: 28,
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80",
      icon: Mountain,
      description: "Tea gardens and natural wonders",
    },
    {
      id: 4,
      name: "Cox's Bazar",
      country: "Bangladesh",
      tours: 38,
      image:
        "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&q=80",
      icon: Waves,
      description: "World's longest natural beach",
    },
    {
      id: 5,
      name: "Rajshahi",
      country: "Bangladesh",
      tours: 22,
      image:
        "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=500&q=80",
      icon: Landmark,
      description: "Silk city with ancient heritage",
    },
    {
      id: 6,
      name: "Khulna",
      country: "Bangladesh",
      tours: 25,
      image:
        "https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?w=500&q=80",
      icon: Mountain,
      description: "Gateway to Sundarbans",
    },
  ];

  return (
    <div className="container mx-auto px-5 mt-20">
      {/* Featured Cities Section */}
      <h2 className="text-3xl font-bold mb-4 text-center">Featured Cities</h2>
      <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
        Explore the most popular destinations in Bangladesh with local guides
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredCities.map((city: TCity) => {
          const CityIcon = city.icon;
          return (
            <Card
              key={city.id}
              className="group cursor-pointer overflow-hidden transition-all shadow-none p-0"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={city.image}
                  alt={city.name}
                  fill
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

                {/* City Icon */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                  <CityIcon className="w-5 h-5 text-primary" />
                </div>

                {/* City Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="text-xl font-bold mb-1">{city.name}</h3>
                  <p className="text-sm text-white/90 mb-2">{city.country}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{city.tours} tours available</span>
                  </div>
                </div>
              </div>

              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {city.description}
                </p>
                <Link href="/tour">
                  <button className="mt-3 text-sm font-semibold text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
                    Explore Tours
                    <TrendingUp className="w-4 h-4" />
                  </button>
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Featured;
