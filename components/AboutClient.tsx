"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, HeartHandshake, PackageCheck, Store } from "lucide-react";
import { useState } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { type Language, translations } from "@/data/i18n";

const aboutCopy = {
  lv: {
    eyebrow: "Par El Gringo",
    title: "Veikals garšām, kuras parasti jāmeklē pārāk tālu",
    lead:
      "El Gringo ir country store pie Rīgas ar amerikāņu, meksikāņu un Eiropas premium produktiem. Mēs apvienojam spilgtas uzkodas, asas mērces, klasiskus dzērienus un produktus, kas ikdienas iepirkšanos padara interesantāku.",
    cta: "Skatīt katalogu",
    visit: "Apmeklēt veikalu",
    storyTitle: "No kulta uzkodām līdz taco vakaram",
    story:
      "Mūsu sortiments sākās ar klientu iecienītām garšām no ASV un Meksikas, bet pakāpeniski izauga par plašu izvēli ģimenes vakariem, ballītēm un īpašām receptēm. Katru produktu izvēlamies tā, lai plauktā būtu ne tikai pazīstami favorīti, bet arī jaunumi, kurus gribas pamēģināt uzreiz.",
    valuesTitle: "Kā mēs strādājam",
    values: [
      { title: "Autentiska izvēle", text: "Oriģināli produkti no uzticamiem piegādātājiem.", icon: BadgeCheck },
      { title: "Ātra piegāde", text: "Pasūtījumi visā Latvijā ar rūpīgu iepakošanu.", icon: PackageCheck },
      { title: "Dzīvs veikals", text: "Klātienē vari apskatīt, pajautāt un izvēlēties.", icon: Store },
      { title: "Draudzīgs serviss", text: "Palīdzam atrast garšas konkrētam vakaram vai receptei.", icon: HeartHandshake }
    ],
    stats: [
      { value: "1000+", label: "produkti sortimentā" },
      { value: "1-3", label: "darba dienu piegāde" },
      { value: "3", label: "galvenie reģioni" }
    ],
    closingTitle: "El Gringo ir par sajūtu, ne tikai produktu",
    closing:
      "Atnāc pēc Takis, aizbrauc ar taco vakara komplektu, Dr Pepper, jaunu mērci un ideju nākamajām vakariņām."
  },
  en: {
    eyebrow: "About El Gringo",
    title: "A store for flavors that usually take too long to find",
    lead:
      "El Gringo is a country store near Riga with American, Mexican and premium European products. We bring together bold snacks, hot sauces, classic drinks and pantry finds that make everyday shopping more interesting.",
    cta: "Browse catalog",
    visit: "Visit the store",
    storyTitle: "From cult snacks to taco night",
    story:
      "Our assortment started with customer-favorite flavors from the USA and Mexico, then grew into a wider selection for family evenings, parties and special recipes. Every product is chosen so the shelf has familiar favorites and new arrivals worth trying right away.",
    valuesTitle: "How we work",
    values: [
      { title: "Authentic selection", text: "Original products from trusted suppliers.", icon: BadgeCheck },
      { title: "Fast delivery", text: "Orders across Latvia with careful packaging.", icon: PackageCheck },
      { title: "Real store", text: "Visit in person, ask questions and choose on site.", icon: Store },
      { title: "Friendly service", text: "We help match flavors to a recipe or a night in.", icon: HeartHandshake }
    ],
    stats: [
      { value: "1000+", label: "products in stock" },
      { value: "1-3", label: "business day delivery" },
      { value: "3", label: "main regions" }
    ],
    closingTitle: "El Gringo is a feeling, not only a product",
    closing:
      "Come for Takis, leave with a taco night kit, Dr Pepper, a new sauce and an idea for the next dinner."
  }
};

export function AboutClient() {
  const [language, setLanguage] = useState<Language>("lv");
  const copy = translations[language];
  const about = aboutCopy[language];

  return (
    <main className="min-h-screen bg-gringo-dark">
      <Header copy={copy} language={language} onLanguageChange={setLanguage} />

      <section className="hero-texture shelf-lines relative overflow-hidden pt-32 text-gringo-cream md:pt-36">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0_54%,rgba(243,234,220,0.08)_54%_55%,transparent_55%)]" />
        <div className="container-shell relative z-10 grid min-h-[660px] items-center gap-12 py-16 lg:grid-cols-[1fr_0.85fr]">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-3 border-l-4 border-gringo-red-orange bg-white/7 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-gringo-gold">
              {about.eyebrow}
            </div>
            <h1 className="display-heading max-w-2xl text-[2.9rem] font-bold leading-[1.08] text-gringo-cream sm:text-[4rem] lg:text-[4.85rem]">
              {about.title}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-gringo-cream/76">{about.lead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#catalog"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gringo-red-orange px-7 text-sm font-black uppercase tracking-[0.14em] text-white shadow-ember transition hover:-translate-y-1 hover:bg-gringo-orange"
              >
                {about.cta} <ArrowRight size={18} />
              </Link>
              <Link
                href="/#visit"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-gringo-cream/25 px-7 text-sm font-black uppercase tracking-[0.14em] text-gringo-cream transition hover:-translate-y-1 hover:border-gringo-gold hover:text-gringo-gold"
              >
                {about.visit}
              </Link>
            </div>
          </div>

          <div className="relative min-h-[390px]">
            <div className="absolute inset-x-10 bottom-2 h-24 rounded-full bg-black/55 blur-2xl" />
            <div className="relative h-[390px] overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/8 shadow-warm-xl">
              <Image
                src="/elgringo.png"
                alt="El Gringo store sign"
                fill
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gringo-dark/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-xs font-black uppercase tracking-[0.22em] text-gringo-gold">
                  El Gringo Country Store
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cream-section py-20 md:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <h2 className="display-heading text-5xl font-bold leading-none text-gringo-dark md:text-7xl">
              {about.storyTitle}
            </h2>
            <p className="mt-6 text-lg leading-8 text-gringo-dark/68">{about.story}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {about.stats.map((stat) => (
              <div key={stat.label} className="rounded-[1.25rem] bg-gringo-dark p-6 text-gringo-cream shadow-warm-xl">
                <span className="display-heading block text-5xl font-bold text-gringo-gold">{stat.value}</span>
                <span className="mt-3 block text-sm font-bold uppercase tracking-[0.12em] text-gringo-cream/62">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gringo-dark py-20 text-gringo-cream md:py-28">
        <div className="container-shell">
          <h2 className="display-heading text-5xl font-bold leading-none md:text-7xl">{about.valuesTitle}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {about.values.map((value) => {
              const Icon = value.icon;

              return (
                <article key={value.title} className="rounded-[1.25rem] border border-white/10 bg-white/5 p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gringo-gold/13 text-gringo-gold">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-6 text-lg font-black uppercase text-gringo-cream">{value.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gringo-cream/62">{value.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cream-section py-20 md:py-28">
        <div className="container-shell">
          <div className="overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#19110d] via-[#292018] to-[#782518] p-8 text-gringo-cream shadow-warm-xl md:p-12">
            <h2 className="display-heading max-w-4xl text-5xl font-bold leading-none md:text-7xl">{about.closingTitle}</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-gringo-cream/70">{about.closing}</p>
          </div>
        </div>
      </section>

      <Footer copy={copy.footer} />
    </main>
  );
}
