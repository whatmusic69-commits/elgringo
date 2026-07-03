"use client";

import { useState } from "react";
import { BrandStorySections } from "@/components/BrandStorySections";
import { CategoryCards } from "@/components/CategoryCards";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { InstagramSection } from "@/components/InstagramSection";
import { PopularProducts } from "@/components/PopularProducts";
import { Testimonials } from "@/components/Testimonials";
import { VisitStoreBanner } from "@/components/VisitStoreBanner";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { type Language, translations } from "@/data/i18n";

export function HomeClient() {
  const [language, setLanguage] = useState<Language>("lv");
  const copy = translations[language];

  return (
    <main className="min-h-screen bg-gringo-dark">
      <Header copy={copy} language={language} onLanguageChange={setLanguage} />
      <Hero copy={copy.hero} />
      <CategoryCards title={copy.categoriesTitle} viewAll={copy.viewAll} categories={copy.categories} />
      <PopularProducts copy={copy.popular} products={copy.products} />
      <VisitStoreBanner copy={copy.visit} />
      <WhyChooseUs copy={copy.why} />
      <BrandStorySections
        brands={copy.brands}
        promo={copy.promo}
        arrivals={copy.arrivals}
        faq={copy.faq}
        newsletter={copy.newsletter}
      />
      <InstagramSection copy={copy.instagram} />
      <Testimonials copy={copy.testimonials} />
      <Footer copy={copy.footer} />
    </main>
  );
}
