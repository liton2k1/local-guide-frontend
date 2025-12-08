/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  Headphones,
  FileText,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Link from "next/link";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: any) {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      toast.success("Message sent successfully!");
      setLoading(false);
      e.target.reset();
    }, 800);
  }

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

  // UPDATED DEPARTMENTS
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
    <div>
      {/* Hero Section */}
      <div className="bg-accent">
        <div className="container mx-auto px-5 text-center py-20">
          <h1 className="text-4xl font-bold mb-4">
            Connecting Travelers With Trusted Local Guides
          </h1>
          <p className="text-muted-foreground text-lg">
            Explore Bangladesh with verified experts who bring culture, history,
            and local stories to life.
          </p>
          <div className="space-x-5">
            <Link href="/tour">
              <Button variant="outline" className="mt-6" size="lg">
                Book a Tour
              </Button>
            </Link>
            <Link href="/register">
              <Button className="mt-6" size="lg">
                Become a Guide
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <section className="container mx-auto px-5 my-20">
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

                <p className="text-sm text-muted-foreground">
                  {info.secondary}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* FORM SECTION */}
          <div className="lg:col-span-2">
            <Card className="shadow-none">
              <CardHeader>
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and our team will contact you shortly.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={onSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input name="name" placeholder="Enter your name" />
                    </div>

                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <Input
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Input name="subject" placeholder="What is this about?" />
                  </div>

                  <div className="space-y-2">
                    <Label>Message</Label>
                    <Textarea
                      name="message"
                      rows={6}
                      placeholder="Type your message here..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* DEPARTMENTS SECTION */}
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
        </div>
      </section>
    </div>
  );
}
