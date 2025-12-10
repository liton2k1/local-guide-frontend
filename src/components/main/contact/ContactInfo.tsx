import { Card, CardContent } from "@/components/ui/card";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

const ContactInfo = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      primary: "+880 1700-000000",
      secondary: "Sat-Thu, 9am-10pm BD Time",
      link: "tel:+8801700000000",
    },
    {
      icon: Mail,
      title: "Email",
      primary: "support@localguide.com",
      secondary: "We reply within 12 hours",
      link: "mailto:support@localguide.com",
    },
    {
      icon: MapPin,
      title: "Head Office",
      primary: "Banani, Dhaka, Bangladesh",
      secondary: "Open for visitors 10am–6pm",
      link: "https://maps.google.com",
    },
    {
      icon: Clock,
      title: "Business Hours",
      primary: "Saturday - Thursday: 9am - 10pm",
      secondary: "Friday: 4pm - 10pm",
      link: null,
    },
  ];
  return (
    <div className="container mx-auto px-5 my-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {contactInfo.map((info, idx) => (
          <Card key={idx} className="shadow-none">
            <CardContent className="p-6 text-center">
              <div className="bg-primary/10 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                <info.icon className="w-7 h-7 text-primary" />
              </div>

              <h3 className="font-semibold text-lg mb-2">{info.title}</h3>

              {info.link ? (
                <a
                  href={info.link}
                  className="text-primary hover:underline font-medium block mb-1"
                >
                  {info.primary}
                </a>
              ) : (
                <p className="font-medium mb-1">{info.primary}</p>
              )}

              <p className="text-sm text-muted-foreground">{info.secondary}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ContactInfo;
