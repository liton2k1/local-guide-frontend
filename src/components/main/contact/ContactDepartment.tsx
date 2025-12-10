import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileText, Headphones, MessageSquare } from "lucide-react";

const ContactDepartment = () => {
  const departments = [
    {
      icon: Headphones,
      title: "Guide Support",
      description:
        "Help with booking guides, tour assistance, or guide verification.",
      email: "support@localguide.com",
    },
    {
      icon: FileText,
      title: "Partnerships",
      description:
        "For hotels, agencies, and travel businesses interested in collaboration.",
      email: "partners@localguide.com",
    },
    {
      icon: MessageSquare,
      title: "Feedback",
      description:
        "Share your travel experience and help us improve our guide services.",
      email: "feedback@localguide.com",
    },
  ];
  return (
    <div className="space-y-6">
      <Card className="shadow-none">
        <CardHeader>
          <CardTitle>Contact Departments</CardTitle>
          <CardDescription>
            Select the right team for a faster response
          </CardDescription>
        </CardHeader>
      </Card>

      {departments.map((dept, idx) => (
        <Card key={idx} className="shadow-none">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 rounded-full p-3 flex items-center justify-center">
                <dept.icon className="w-6 h-6 text-primary" />
              </div>

              <div>
                <h3 className="font-semibold mb-1">{dept.title}</h3>

                <p className="text-sm text-muted-foreground mb-2">
                  {dept.description}
                </p>

                <a
                  href={`mailto:${dept.email}`}
                  className="text-sm text-primary hover:underline"
                >
                  {dept.email}
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ContactDepartment;
