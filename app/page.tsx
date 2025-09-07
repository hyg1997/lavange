"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Memberships from "@/components/Memberships";
import BookingForm from "@/components/BookingForm";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

interface ContentData {
  hero: {
    title: string;
    subtitle: string;
    tagline: string;
    cta: string;
  };
  about: {
    title: string;
    description: string;
  };
  services: Array<{
    name: string;
    description: string;
    options?: Array<string | { name: string; description: string }>;
  }>;
  memberships: Array<{
    type: string;
    name: string;
    price: number;
    period: string;
    benefits: string[];
    popular?: boolean;
  }>;
  contact: {
    location: string;
    hours: string;
    email: string;
    phone: string;
    cta: string;
  };
}

export default function Home() {
  const [content, setContent] = useState<ContentData | null>(null);

  useEffect(() => {
    fetch("/content.json")
      .then((response) => response.json())
      .then((data) => setContent(data))
      .catch((error) => console.error("Error loading content:", error));
  }, []);

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-amber-400 mx-auto mb-4"></div>
          <p className="text-white text-xl">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero data={content.hero} />
      <About data={content.about} />
      <Services data={content.services} />
      <Memberships data={content.memberships} />
      <BookingForm />
      <Contact data={content.contact} />
      <Footer />
    </main>
  );
}