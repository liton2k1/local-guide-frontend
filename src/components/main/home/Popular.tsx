import { Card } from "@/components/ui/card";
import Image from "next/image";

const Popular = () => {
  const popularDestinations = [
    {
      name: "Old Town Walk",
      tours: 45,
      image:
        "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600&h=400&fit=crop",
    },
    {
      name: "Mountain Trek",
      tours: 32,
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    },
    {
      name: "Culinary Experience",
      tours: 28,
      image:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
    },
    {
      name: "Harbor Cruise",
      tours: 19,
      image:
        "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop",
    },
  ];
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Popular Destinations
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-1">{dest.name}</h3>
                  <p className="text-sm opacity-90">
                    {dest.tours} tours available
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Popular;
