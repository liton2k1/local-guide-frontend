import Hero from "@/components/main/faq/Hero";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
// import faq from "../../../../public/images/faq.png";

const faqs = [
  {
    question: "What is Local Guide?",
    answer:
      "Local Guide is a platform that connects travelers with expert local guides to explore destinations, tours, and activities.",
  },
  {
    question: "How can I book a tour?",
    answer:
      "You can browse tours on our website, select your preferred tour, and book it online using our secure payment system.",
  },
  {
    question: "Can I cancel or reschedule a booking?",
    answer:
      "Yes, most tours can be canceled or rescheduled depending on the guide’s policy. Please check the booking details for each tour.",
  },
  {
    question: "Do I need a local guide for every tour?",
    answer:
      "While many tours offer guides, some self-guided experiences are also available. You can filter tours by guide availability.",
  },
  {
    question: "How do I contact support?",
    answer:
      "You can contact our support team via the Contact page or by emailing support@yourwebsite.com.",
  },
];

export const metadata = {
  title: "FAQ | Local Guide",
  description:
    "Frequently Asked Questions about Local Guide, bookings, tours, and support.",
};

const FAQ = () => {
  return (
    <div>
      <Hero />
      <div className="max-w-md mx-auto border rounded-md my-20">
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="bg-background text-foreground dark:bg-gray-800 dark:text-gray-100 px-5 py-4 rounded-lg font-medium hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-5 py-4 text-muted-foreground dark:text-gray-300">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};
export default FAQ;
