"use client";

import Link from "next/link";
import { ArrowRight, Clock, MapPin, PackageCheck, Truck } from "lucide-react";
import { useState } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { type Language, translations } from "@/data/i18n";

const deliveryCopy = {
  lv: {
    eyebrow: "Piegāde",
    title: "Saņem El Gringo garšas ātri un vienkārši",
    lead:
      "Pasūti savas iecienītākās uzkodas, dzērienus un mērces tiešsaistē, un mēs rūpīgi sagatavosim sūtījumu piegādei. Galvenais piegādes veids ir Omniva pakomāti visā Latvijā.",
    cta: "Skatīt katalogu",
    priceLabel: "Omniva piegāde",
    price: "2.99 EUR",
    priceNote: "Fiksēta cena standarta sūtījumam uz pakomātu.",
    sectionTitle: "Kā notiek piegāde",
    details: [
      { title: "Omniva pakomāti", text: "Izvēlies sev ērtāko pakomātu un saņem pasūtījumu, kad tas ir gatavs izņemšanai.", icon: MapPin },
      { title: "Rūpīga iepakošana", text: "Trauslākus produktus un dzērienus iepakojam tā, lai tie droši nonāktu līdz galamērķim.", icon: PackageCheck },
      { title: "Ātra apstrāde", text: "Pasūtījumus sagatavojam pēc iespējas ātrāk darba dienās un nododam piegādei.", icon: Clock }
    ],
    stepsTitle: "No pasūtījuma līdz pakomātam",
    steps: [
      "Izvēlies produktus katalogā un pievieno tos grozam.",
      "Noformē pasūtījumu un norādi Omniva pakomātu.",
      "Mēs sakomplektējam pirkumu un nododam to piegādei.",
      "Saņem īsziņu no Omniva un izņem sūtījumu sev ērtā laikā."
    ],
    noteTitle: "Vienkārši, saprotami un bez liekiem pārsteigumiem",
    note:
      "Piegādes cena ir 2.99 EUR. Ja pasūtījumā būs īpaši lieli vai nestandarta produkti, pirms nosūtīšanas sazināsimies un precizēsim labāko risinājumu."
  },
  en: {
    eyebrow: "Delivery",
    title: "Get El Gringo flavors quickly and easily",
    lead:
      "Order your favorite snacks, drinks and sauces online, and we will prepare the parcel carefully. The main delivery option is Omniva parcel machines across Latvia.",
    cta: "Browse catalog",
    priceLabel: "Omniva delivery",
    price: "2.99 EUR",
    priceNote: "Fixed price for a standard parcel machine shipment.",
    sectionTitle: "How delivery works",
    details: [
      { title: "Omniva parcel machines", text: "Choose the most convenient parcel machine and pick up the order when it is ready.", icon: MapPin },
      { title: "Careful packaging", text: "Fragile products and drinks are packed so they arrive safely.", icon: PackageCheck },
      { title: "Fast handling", text: "Orders are prepared as quickly as possible on business days and handed over for delivery.", icon: Clock }
    ],
    stepsTitle: "From order to pickup",
    steps: [
      "Choose products in the catalog and add them to the cart.",
      "Place the order and select an Omniva parcel machine.",
      "We pack the order and hand it over for delivery.",
      "Receive an Omniva message and pick up the parcel when it suits you."
    ],
    noteTitle: "Simple, clear and without surprises",
    note:
      "Delivery costs 2.99 EUR. If an order includes unusually large or non-standard products, we will contact you before shipping and confirm the best option."
  }
};

export function DeliveryClient() {
  const [language, setLanguage] = useState<Language>("lv");
  const copy = translations[language];
  const delivery = deliveryCopy[language];

  return (
    <main className="min-h-screen bg-gringo-dark">
      <Header copy={copy} language={language} onLanguageChange={setLanguage} />

      <section className="hero-texture shelf-lines relative overflow-hidden pt-32 text-gringo-cream md:pt-36">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0_54%,rgba(243,234,220,0.08)_54%_55%,transparent_55%)]" />
        <div className="container-shell relative z-10 grid min-h-[640px] items-center gap-12 py-16 lg:grid-cols-[1fr_0.78fr]">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-3 border-l-4 border-gringo-red-orange bg-white/7 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-gringo-gold">
              {delivery.eyebrow}
            </div>
            <h1 className="display-heading max-w-2xl text-[3rem] font-bold leading-[1.08] text-gringo-cream sm:text-[4.2rem] lg:text-[5rem]">
              {delivery.title}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-gringo-cream/76">{delivery.lead}</p>
            <Link
              href="/#catalog"
              className="mt-9 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gringo-red-orange px-7 text-sm font-black uppercase tracking-[0.14em] text-white shadow-ember transition hover:-translate-y-1 hover:bg-gringo-orange"
            >
              {delivery.cta} <ArrowRight size={18} />
            </Link>
          </div>

          <div className="rounded-[1.75rem] border border-white/12 bg-white/8 p-8 shadow-warm-xl backdrop-blur-sm">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gringo-gold/13 text-gringo-gold">
              <Truck size={26} />
            </span>
            <p className="mt-8 text-sm font-black uppercase tracking-[0.2em] text-gringo-gold">{delivery.priceLabel}</p>
            <div className="display-heading mt-3 text-7xl font-bold leading-none text-gringo-cream md:text-8xl">
              {delivery.price}
            </div>
            <p className="mt-5 max-w-sm text-base leading-7 text-gringo-cream/68">{delivery.priceNote}</p>
          </div>
        </div>
      </section>

      <section className="cream-section py-20 md:py-28">
        <div className="container-shell">
          <h2 className="display-heading text-5xl font-bold leading-none text-gringo-dark md:text-7xl">
            {delivery.sectionTitle}
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {delivery.details.map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.title} className="rounded-[1.25rem] bg-gringo-dark p-7 text-gringo-cream shadow-warm-xl">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gringo-gold/13 text-gringo-gold">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-6 text-lg font-black uppercase">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gringo-cream/62">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gringo-dark py-20 text-gringo-cream md:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.82fr_1fr]">
          <div>
            <h2 className="display-heading text-5xl font-bold leading-none md:text-7xl">{delivery.stepsTitle}</h2>
          </div>
          <ol className="grid gap-4">
            {delivery.steps.map((step, index) => (
              <li key={step} className="flex gap-5 rounded-[1.25rem] border border-white/10 bg-white/5 p-5">
                <span className="display-heading flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gringo-red-orange text-2xl font-bold text-white">
                  {index + 1}
                </span>
                <p className="self-center text-base leading-7 text-gringo-cream/72">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cream-section py-20 md:py-28">
        <div className="container-shell">
          <div className="overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#19110d] via-[#292018] to-[#782518] p-8 text-gringo-cream shadow-warm-xl md:p-12">
            <h2 className="display-heading max-w-4xl text-5xl font-bold leading-none md:text-7xl">{delivery.noteTitle}</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-gringo-cream/70">{delivery.note}</p>
          </div>
        </div>
      </section>

      <Footer copy={copy.footer} />
    </main>
  );
}
