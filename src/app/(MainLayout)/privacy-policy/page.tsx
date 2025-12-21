import Detailed from "@/components/main/privacy/Detailed";
import Hero from "@/components/main/privacy/Hero";
import Highlights from "@/components/main/privacy/Highlights";

export const metadata = {
  title: "Privacy Policy | Local Guide",
  description:
    "Learn how Local Guide collects, uses, and protects your personal information.",
};

const PrivacyPolicy = () => {
  return (
    <div>
      <Hero />
      <Highlights />
      <Detailed />
    </div>
  );
};

export default PrivacyPolicy;
