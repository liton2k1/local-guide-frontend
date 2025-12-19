/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

import dhaka from "../../../../public/images/dhaka.jpg";
import chattogram from "../../../../public/images/chattogram.jpg";
import rajshahi from "../../../../public/images/rajshahi.jpg";
import sylhet from "../../../../public/images/sylhet.jpg";

type City = {
  id: number;
  name: string;
  description: string;
  image: any;
};

const cities: City[] = [
  {
    id: 1,
    name: "Dhaka",
    description: "The vibrant capital city full of culture, history, and life.",
    image: dhaka,
  },
  {
    id: 2,
    name: "Chattogram",
    description: "A scenic port city with beaches, hills, and coastal beauty.",
    image: chattogram,
  },
  {
    id: 3,
    name: "Sylhet",
    description: "Famous for tea gardens, hills, and natural landscapes.",
    image: sylhet,
  },
  {
    id: 4,
    name: "Rajshahi",
    description: "Known for silk, mangoes, and ancient historical heritage.",
    image: rajshahi,
  },
];

const Featured = () => {
  return (
    <div className="container mx-auto px-5 mt-20">
      <h2 className="text-3xl font-bold text-center mb-4">Featured Cities</h2>
      <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
        Discover top cities across Bangladesh with unique culture and travel
        experiences.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cities.map((city) => (
          <Link
            key={city.id}
            href={`/tour?search=${encodeURIComponent(city.name)}`} // same as Hero search
          >
            <Card className="group cursor-pointer overflow-hidden shadow-none p-0">
              <div className="relative h-64">
                <Image
                  src={city.image}
                  alt={city.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="text-lg font-bold">{city.name}</h3>
                  <p className="text-sm opacity-90 line-clamp-2">
                    {city.description}
                  </p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Featured;
