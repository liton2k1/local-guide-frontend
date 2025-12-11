import Hero from "@/components/main/home/Hero";
import Featured from "@/components/main/home/Featured";
import Popular from "@/components/main/home/Popular";
import WhyChoose from "@/components/main/home/WhyChoose";
import CTA from "@/components/main/home/CTA";
import Stat from "@/components/main/home/Stat";
import Guide from "@/components/main/home/Guide";
import Testimonial from "@/components/main/home/Testimonial";

export default function LocalGuideHomepage() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Stat />
      <Featured />
      <Guide />
      <Popular />
      <WhyChoose />
      <Testimonial />
      <CTA />
    </div>
  );
}
