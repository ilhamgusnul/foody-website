"use client";

import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import CategoryBar from "@/components/home/CategoryBar";
import RecommendedSection from "@/components/home/RecommendedSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <Hero />
      <CategoryBar />
      <RecommendedSection />
      <Footer />
    </main>
  );
}
