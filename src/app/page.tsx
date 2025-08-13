"use client";
import { Header } from "@/components/layout/Header";
import React, { useState } from 'react';
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhyTataAigSection } from "@/components/sections/WhyTataAigSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { AppDownloadSection } from "@/components/sections/AppDownloadSection";
import { ArticlesSection } from "@/components/sections/ArticlesSection";
import FloatingButton from "@/components/ui/FloatingButton";
import ChatWindow from "@/components/ui/ChatWindow";
export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>

        <HeroSection />
        <WhyTataAigSection />
        <TestimonialsSection />
        <ProductsSection />
        <AboutSection />
        <AppDownloadSection />
        <ArticlesSection />
      </main>
      <Footer />
      <FloatingButton onClick={() => setIsChatOpen((prev) => !prev)} />
      <ChatWindow isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
