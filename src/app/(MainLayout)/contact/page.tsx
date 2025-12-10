import ContactForm from "@/components/main/contact/ContactForm";
import Hero from "@/components/main/contact/Hero";
import ContactInfo from "@/components/main/contact/ContactInfo";
import ContactDepartment from "@/components/main/contact/ContactDepartment";

export default function Contact() {
  return (
    <div>
      <Hero />
      <ContactInfo />
      <section className="container mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <ContactForm />
          <ContactDepartment />
        </div>
      </section>
    </div>
  );
}
