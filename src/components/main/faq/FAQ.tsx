import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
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
  return (
    <div className="container mx-auto px-5 mt-20 ">
      {/* Intro Section */}
      <div className="text-center">
        <h2 className="text-3xl font-semibold mb-3">
          Frequently Asked Questions
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Find answers to common questions about Local Guide, booking tours,
          cancellations, payments, and customer support.
        </p>
      </div>

      {/* FAQ Accordion */}
      <div className="lg:mx-0 mx-5">
        <div className="max-w-md mx-auto border rounded-md my-16">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="bg-background text-foreground px-5 py-4 rounded-lg font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-5 py-4 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
