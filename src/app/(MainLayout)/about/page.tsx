import Hero from "@/components/main/about/Hero";
import WhatWeOffer from "@/components/main/about/WhatWeOffer";
import Stats from "@/components/main/about/Stats";
import CTA from "@/components/main/about/CTA";
import Testimonial from "@/components/main/home/Testimonial";

// SEO
export const metadata = {
  title: "About Us | Local Guide",
  description:
    "Learn about our company, what we offer, and why our customers trust us. Discover our mission, values, and success stories.",
};

export default function AboutPage() {
  return (
    <div>
      <Hero />
      <WhatWeOffer />
      <Stats />
      <Testimonial />
      <CTA />
    </div>
  );
}
