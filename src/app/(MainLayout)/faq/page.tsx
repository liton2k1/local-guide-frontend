import Hero from "@/components/main/faq/Hero";
import FAQ from "@/components/main/faq/FAQ";
import Stat from "@/components/main/faq/Stat";
import Trust from "@/components/main/faq/Trust";

export const metadata = {
  title: "FAQ | Local Guide",
  description:
    "Frequently Asked Questions about Local Guide, bookings, tours, and support.",
};

const Page = () => {
  return (
    <div>
      <Hero />
      <FAQ />
      <Stat />
      <Trust />
    </div>
  );
};

export default Page;
