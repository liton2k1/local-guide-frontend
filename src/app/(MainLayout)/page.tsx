import Hero from "@/components/main/home/Hero";
import Category from "@/components/main/home/Category";
import Featured from "@/components/main/home/Featured";
import Popular from "@/components/main/home/Popular";
import WhyChoose from "@/components/main/home/WhyChoose";
import CTA from "@/components/main/home/CTA";
import Stat from "@/components/main/home/Stat";

export default function LocalGuideHomepage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <Hero />

      {/* stat */}
      <Stat />

      {/* Categories */}
      <Category />

      {/* Featured Guides */}
      <Featured />

      {/* Popular Destinations */}
      <Popular />

      {/* Why Choose Us */}
      <WhyChoose />

      {/* CTA Section */}
      <CTA />
    </div>
  );
}
