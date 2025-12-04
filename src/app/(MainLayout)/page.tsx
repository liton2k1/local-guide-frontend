"use client";

import { useState } from "react";
import {
  MapPin,
  Search,
  Star,
  Users,
  Calendar,
  Award,
  TrendingUp,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Hero from "@/components/main/home/Hero";
import Category from "@/components/main/home/Category";
import Featured from "@/components/main/home/Featured";
import Popular from "@/components/main/home/Popular";
import WhyChoose from "@/components/main/home/WhyChoose";
import CTA from "@/components/main/home/CTA";

export default function LocalGuideHomepage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <Hero />

      {/* Categories */}
      <Category />

      {/* Featured Guides */}
      <Featured />

      {/* Popular Destinations */}
      <Popular />

      {/* Why Choose Us */}
      <WhyChoose />

      {/* CTA Section */}
      <CTA />
    </div>
  );
}
