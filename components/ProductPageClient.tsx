"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Minus, Plus, RotateCcw, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { useState } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/data/products";
import { type Language, translations } from "@/data/i18n";

const relatedProducts: Product[] = [
  {
    name: "Doritos Nacho Cheese",
    price: "€2.49",
    badge: "Hot",
    image: "/products/doritos.png",
    hasImage: true,
    colors: ["#e0552b", "#d6a24a"],
    category: "Snacks",
    brand: "Doritos"
  },
  {
    name: "Cheetos Flamin' Hot",
    price: "€2.79",
    badge: "New",
    image: "",
    colors: ["#e0552b", "#c94a24"],
    category: "Snacks",
    brand: "Cheetos"
  },
  {
    name: "Ruffles Sour Cream & Onion",
    price: "€2.59",
    badge: "New",
    image: "",
    colors: ["#203118", "#d6a24a"],
    category: "Snacks",
    brand: "Ruffles"
  },
  {
    name: "Lay's Classic",
    price: "€2.39",
    badge: "Best Seller",
    image: "",
    colors: ["#f1c24d", "#c94a24"],
    category: "Snacks",
    brand: "Lay's"
  }
];

const benefits = [
  { title: "Ātra piegāde", text: "1–3 darba dienas", icon: Truck },
  { title: "Drošs maksājums", text: "100% aizsargāti", icon: ShieldCheck },
  { title: "30 dienu atgriešana", text: "Bez jautājumiem", icon: RotateCcw }
];

export function ProductPageClient({ product }: { product: Product }) {
  const [language, setLanguage] = useState<Language>("lv");
  const [quantity, setQuantity] = useState(1);
  const copy = translations[language];
  const priceLabel = typeof product.price === "number" ? `€${product.price.toFixed(2)}` : product.price;
  const badgeLabel = copy.popular.badges[product.badge] ?? product.badge;

  return (
    <main className="min-h-screen bg-gringo-dark">
      <Header copy={copy} language={language} onLanguageChange={setLanguage} />

      <section className="cream-section pt-36 md:pt-40">
        <div className="container-shell">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-gringo-dark/52">
            <Link href="/" className="transition hover:text-gringo-red-orange">Sākums</Link>
            <span>/</span>
            <Link href="/#catalog" className="transition hover:text-gringo-red-orange">{product.origin}</Link>
            <span>/</span>
            <Link href="/#catalog" className="transition hover:text-gringo-red-orange">{product.category}</Link>
            <span>/</span>
            <span className="text-gringo-dark">{product.name}</span>
          </nav>
        </div>
      </section>

      <section className="cream-section py-8 md:py-14">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.95fr_1fr] lg:items-center">
          <div className="relative overflow-hidden rounded-[24px] border border-gringo-dark/10 bg-[#fbf4e8] p-5 shadow-[0_24px_70px_rgba(25,18,12,0.16)] md:p-8">
            <span className="absolute left-6 top-6 z-10 rounded-full bg-gringo-gold px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-gringo-dark">
              {badgeLabel}
            </span>
            <div className="relative flex min-h-[430px] items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-white/70 via-gringo-cream to-gringo-gold/16 p-8 md:min-h-[540px]">
              <div className="absolute bottom-16 h-10 w-[58%] rounded-full bg-gringo-dark/18 blur-lg" />
              <div className="relative z-10 h-[320px] w-full max-w-[390px] md:h-[430px]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 470px, 90vw"
                  className="object-contain drop-shadow-[0_30px_28px_rgba(24,12,8,0.25)]"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="text-gringo-dark">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-gringo-red-orange">
              {product.brand}
            </p>
            <h1 className="display-heading max-w-2xl text-5xl font-bold leading-none md:text-7xl">
              {product.name}
            </h1>
            <p className="mt-5 text-4xl font-black text-gringo-red-orange">{priceLabel}</p>
            <p className="mt-6 max-w-xl text-base leading-7 text-gringo-dark/66">
              Kraukšķīgas Takis Fuego kukurūzas uzkodas ar intensīvu čili un laima garšu. Spilgts, pikants un skābens favorīts no USA plaukta.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-gringo-dark">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              Noliktavā
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="flex h-14 w-full items-center justify-between rounded-full border border-gringo-dark/12 bg-white/62 px-2 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-gringo-dark transition hover:bg-gringo-dark hover:text-gringo-cream"
                  aria-label="Samazināt daudzumu"
                >
                  <Minus size={17} />
                </button>
                <span className="text-base font-black">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((current) => current + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-gringo-dark transition hover:bg-gringo-dark hover:text-gringo-cream"
                  aria-label="Palielināt daudzumu"
                >
                  <Plus size={17} />
                </button>
              </div>
              <button className="inline-flex min-h-14 flex-1 items-center justify-center gap-3 rounded-full bg-gringo-red-orange px-7 text-sm font-black uppercase tracking-[0.14em] text-white shadow-ember transition hover:-translate-y-1 hover:bg-gringo-orange">
                <ShoppingBag size={18} />
                PIEVIENOT GROZAM
              </button>
              <button
                className="flex h-14 w-full items-center justify-center rounded-full border border-gringo-dark/12 bg-white/62 text-gringo-dark transition hover:border-gringo-red-orange hover:text-gringo-red-orange sm:w-14"
                aria-label="Pievienot favorītiem"
              >
                <Heart size={20} />
              </button>
            </div>

            <dl className="mt-8 grid gap-3 border-t border-gringo-dark/10 pt-6 text-sm">
              <ProductMeta label="Kategorija" value={product.category} />
              <ProductMeta label="Zīmols" value={product.brand} />
              <ProductMeta label="Svars" value={product.weight} />
            </dl>
          </div>
        </div>
      </section>

      <section className="cream-section pb-20">
        <div className="container-shell grid gap-4 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article key={benefit.title} className="flex items-center gap-4 rounded-[1.25rem] bg-white/62 p-5 shadow-[0_16px_36px_rgba(25,18,12,0.08)]">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gringo-gold/18 text-gringo-red-orange">
                  <Icon size={22} />
                </span>
                <span>
                  <span className="block font-black uppercase text-gringo-dark">{benefit.title}</span>
                  <span className="text-sm text-gringo-dark/58">{benefit.text}</span>
                </span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-gringo-dark py-20 text-gringo-cream md:py-28">
        <div className="container-shell">
          <h2 className="display-heading text-5xl font-bold leading-none md:text-7xl">SAISTĪTIE PRODUKTI</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.name}
                product={item}
                addToCartLabel={copy.popular.addToCart}
                badgeLabel={copy.popular.badges[item.badge]}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="cream-section py-20 md:py-28">
        <div className="container-shell grid gap-12 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <h2 className="display-heading text-5xl font-bold leading-none text-gringo-dark md:text-7xl">
              PRODUKTA APRAKSTS
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-gringo-dark/68">
              {product.description}
            </p>
          </div>
          <div className="rounded-[1.75rem] bg-gringo-dark p-7 text-gringo-cream shadow-warm-xl">
            <h2 className="display-heading text-4xl font-bold leading-none">PRODUKTA INFORMĀCIJA</h2>
            <dl className="mt-7 grid gap-4 text-sm">
              <ProductMeta label="Izcelsmes valsts" value={product.origin} inverted />
              <ProductMeta label="Zīmols" value={product.brand} inverted />
              <ProductMeta label="Svars" value={product.weight} inverted />
              <ProductMeta label="Kategorija" value={product.category} inverted />
              <ProductMeta label="Garša" value={product.flavour} inverted />
            </dl>
          </div>
        </div>
      </section>

      <Footer copy={copy.footer} />
    </main>
  );
}

function ProductMeta({
  label,
  value,
  inverted = false
}: {
  label: string;
  value?: string;
  inverted?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between gap-6 border-b pb-3 last:border-b-0 ${
      inverted ? "border-white/10" : "border-gringo-dark/10"
    }`}>
      <dt className={`font-black uppercase tracking-[0.12em] ${inverted ? "text-gringo-gold" : "text-gringo-dark/52"}`}>
        {label}
      </dt>
      <dd className={`text-right font-bold ${inverted ? "text-gringo-cream" : "text-gringo-dark"}`}>{value}</dd>
    </div>
  );
}
