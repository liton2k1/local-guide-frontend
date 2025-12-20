import Hero from "@/components/main/home/Hero";
import Featured from "@/components/main/home/Featured";
import PopularTour from "@/components/main/home/PopularTour";
import WhyChoose from "@/components/main/home/WhyChoose";
import CTA from "@/components/main/home/CTA";
import Stat from "@/components/main/home/Stat";
import Guide from "@/components/main/home/Guide";
import Testimonial from "@/components/main/home/Testimonial";
import PopularDestination from "@/components/main/home/PopularDestination";

// SEO
export const metadata = {
  title: "Local Guide | Explore Tours and Destinations",
  description:
    "Discover the best tours, guides, and destinations. Plan your perfect trip with our expert local guides and travel experiences.",
};

export default function LocalGuideHomepage() {
  return (
    <div>
      <Hero />
      <Stat />
      <PopularTour />
      <Guide />
      <Featured />
      <PopularDestination />
      <WhyChoose />
      <Testimonial />
      <CTA />
    </div>
  );
}
