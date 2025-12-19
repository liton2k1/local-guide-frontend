import { Card } from "@/components/ui/card";
import Image from "next/image";
import img1 from "../../../../public/images/cox.jpg";
import img2 from "../../../../public/images/koakata.jpg";
import img3 from "../../../../public/images/lalbag.jpg";
import img4 from "../../../../public/images/sjek.jpg";
import Link from "next/link";

const PopularDestination = () => {
  const popularDestinations = [
    {
      name: "Cox Bazar Sea Beach",
      description: "World’s longest natural sea beach with stunning sunsets.",
      image: img1,
    },
    {
      name: "Kuakata",
      description: "A rare beach where you can enjoy both sunrise and sunset.",
      image: img2,
    },
    {
      name: "Lalbagh Fort",
      description: "A historic Mughal fort rich in culture and heritage.",
      image: img3,
    },
    {
      name: "Shajek Valley",
      description: "Hill-top paradise surrounded by clouds and greenery.",
      image: img4,
    },
  ];

  return (
    <div className="container mx-auto px-5 mt-20">
      <h2 className="text-3xl font-bold mb-5 text-center">
        Popular Destinations
      </h2>
      <p className="text-center text-muted-foreground mb-10">
        Explore popular destinations and unforgettable travel experiences.
      </p>
      <Link href="/tour">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularDestinations.map((dest, idx) => (
            <Card
              key={idx}
              className="overflow-hidden group cursor-pointer shadow-none p-0"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  width={600}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-1">{dest.name}</h3>
                  <p className="text-sm opacity-90">
                    {dest.description} tours available
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Link>
    </div>
  );
};

export default PopularDestination;
