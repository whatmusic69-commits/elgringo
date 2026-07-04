"use client";

import Image from "next/image";
import Link from "next/link";
import { CreditCard, Minus, PackageCheck, Plus, ShoppingBag, Trash2, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { type Product, products } from "@/data/products";
import { type Language, translations } from "@/data/i18n";

type CartItem = {
  product: Product;
  quantity: number;
};

const initialItems: CartItem[] = [
  { product: products[0], quantity: 2 },
  { product: products[2], quantity: 1 },
  { product: products[3], quantity: 1 }
];

function numericPrice(product: Product) {
  return typeof product.price === "number" ? product.price : Number(product.price.replace(/[^\d.]/g, ""));
}

function formatPrice(value: number) {
  return `€${value.toFixed(2)}`;
}

export function CartClient() {
  const [language, setLanguage] = useState<Language>("lv");
  const [items, setItems] = useState(initialItems);
  const [deliveryMethod, setDeliveryMethod] = useState<"omniva" | "pickup">("omniva");
  const copy = translations[language];
  const subtotal = useMemo(
    () => items.reduce((total, item) => total + numericPrice(item.product) * item.quantity, 0),
    [items]
  );
  const delivery = items.length > 0 && deliveryMethod === "omniva" ? 2.99 : 0;
  const total = subtotal + delivery;

  function updateQuantity(productName: string, nextQuantity: number) {
    setItems((currentItems) =>
      currentItems
        .map((item) => item.product.name === productName ? { ...item, quantity: Math.max(1, nextQuantity) } : item)
    );
  }

  function removeItem(productName: string) {
    setItems((currentItems) => currentItems.filter((item) => item.product.name !== productName));
  }

  return (
    <main className="min-h-screen bg-gringo-dark">
      <Header copy={copy} language={language} onLanguageChange={setLanguage} />

      <section className="hero-texture shelf-lines relative overflow-hidden pt-32 text-gringo-cream md:pt-36">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0_54%,rgba(243,234,220,0.08)_54%_55%,transparent_55%)]" />
        <div className="container-shell relative z-10 py-16 md:py-20">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-3 border-l-4 border-gringo-red-orange bg-white/7 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-gringo-gold">
              Grozs
            </div>
            <h1 className="display-heading text-[3.2rem] font-bold leading-[1.02] text-gringo-cream sm:text-[4.5rem] lg:text-[5.6rem]">
              Tavs pirkumu grozs
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-gringo-cream/76">
              Pārbaudi produktus, izvēlies Omniva piegādi un sagatavo pasūtījumu noformēšanai.
            </p>
          </div>
        </div>
      </section>

      <section className="cream-section py-12 md:py-20">
        <div className="container-shell grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="grid gap-4">
            {items.length > 0 ? (
              items.map((item) => (
                <article
                  key={item.product.name}
                  className="grid gap-4 rounded-[1.5rem] border border-gringo-dark/10 bg-white/70 p-4 shadow-[0_18px_45px_rgba(25,18,12,0.08)] md:grid-cols-[112px_1fr_auto] md:items-center"
                >
                  <div className="relative flex h-28 items-center justify-center rounded-[1.25rem] bg-gringo-cream">
                    <div className="absolute bottom-5 h-5 w-20 rounded-full bg-gringo-dark/14 blur-md" />
                    {item.product.hasImage ? (
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="112px"
                        className="object-contain p-4"
                      />
                    ) : (
                      <span className="display-heading text-2xl font-bold text-gringo-red-orange">
                        {item.product.name.slice(0, 2)}
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-gringo-red-orange">
                      {item.product.category}
                    </p>
                    <h2 className="mt-2 text-lg font-black text-gringo-dark">{item.product.name}</h2>
                    <p className="mt-2 text-sm font-semibold text-gringo-dark/54">
                      {item.product.brand} · {item.product.weight}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.product.name)}
                      className="mt-4 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-gringo-dark/48 transition hover:text-gringo-red-orange"
                    >
                      <Trash2 size={15} /> Noņemt
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
                    <div className="flex h-12 w-32 items-center justify-between rounded-full border border-gringo-dark/10 bg-white px-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.name, item.quantity - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-gringo-dark transition hover:bg-gringo-dark hover:text-gringo-cream"
                        aria-label="Samazināt daudzumu"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-black text-gringo-dark">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.product.name, item.quantity + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full text-gringo-dark transition hover:bg-gringo-dark hover:text-gringo-cream"
                        aria-label="Palielināt daudzumu"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <p className="text-2xl font-black text-gringo-red-orange">
                      {formatPrice(numericPrice(item.product) * item.quantity)}
                    </p>
                  </div>
                </article>
              ))
            ) : (
              <div className="rounded-[1.5rem] bg-white/70 p-8 text-center shadow-[0_18px_45px_rgba(25,18,12,0.08)]">
                <ShoppingBag className="mx-auto text-gringo-red-orange" size={36} />
                <h2 className="mt-4 text-xl font-black text-gringo-dark">Grozs ir tukšs</h2>
                <Link href="/products" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-gringo-red-orange px-6 text-sm font-black uppercase tracking-[0.14em] text-white">
                  Atgriezties veikalā
                </Link>
              </div>
            )}
          </div>

          <aside className="self-start rounded-[1.5rem] bg-gringo-dark p-6 text-gringo-cream shadow-warm-xl">
            <h2 className="display-heading text-4xl font-bold leading-none">Pasūtījuma kopsavilkums</h2>
            <dl className="mt-7 grid gap-4 border-b border-white/10 pb-6 text-sm">
              <SummaryRow label="Starpsumma" value={formatPrice(subtotal)} />
              <SummaryRow label={deliveryMethod === "omniva" ? "Omniva piegāde" : "Saņemšana veikalā"} value={formatPrice(delivery)} />
            </dl>
            <div className="mt-6 grid gap-3">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-gringo-gold">Saņemšanas veids</p>
              <DeliveryOption
                checked={deliveryMethod === "omniva"}
                title="Omniva pakomāts"
                text="Piegāde visā Latvijā"
                price="€2.99"
                onSelect={() => setDeliveryMethod("omniva")}
              />
              <DeliveryOption
                checked={deliveryMethod === "pickup"}
                title="Saņemt veikalā"
                text="Tallinas šoseja 72, Baltezers"
                price="€0.00"
                onSelect={() => setDeliveryMethod("pickup")}
              />
            </div>
            <div className="mt-6 flex items-end justify-between gap-4">
              <span className="text-sm font-black uppercase tracking-[0.16em] text-gringo-gold">Kopā</span>
              <span className="text-4xl font-black text-gringo-gold">{formatPrice(total)}</span>
            </div>

            <label className="mt-7 block">
              <span className="mb-2 block text-xs font-black uppercase tracking-[0.16em] text-gringo-gold">Promo kods</span>
              <input
                placeholder="ELGRINGO10"
                className="h-12 w-full rounded-full border border-white/12 bg-gringo-cream px-4 text-sm font-semibold text-gringo-dark outline-none placeholder:text-gringo-dark/38 focus:border-gringo-gold"
              />
            </label>

            <button className="mt-5 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-gringo-red-orange px-7 text-sm font-black uppercase tracking-[0.14em] text-white shadow-ember transition hover:-translate-y-1 hover:bg-gringo-orange">
              <CreditCard size={18} />
              Noformēt pasūtījumu
            </button>

            <div className="mt-6 grid gap-3 text-sm text-gringo-cream/66">
              <span className="flex gap-3"><Truck size={18} className="shrink-0 text-gringo-gold" /> Omniva piegāde 2.99 EUR</span>
              <span className="flex gap-3"><PackageCheck size={18} className="shrink-0 text-gringo-gold" /> Rūpīga iepakošana trausliem produktiem</span>
            </div>
          </aside>
        </div>
      </section>

      <Footer copy={copy.footer} />
    </main>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-gringo-cream/62">{label}</dt>
      <dd className="font-black text-gringo-cream">{value}</dd>
    </div>
  );
}

function DeliveryOption({
  checked,
  title,
  text,
  price,
  onSelect
}: {
  checked: boolean;
  title: string;
  text: string;
  price: string;
  onSelect: () => void;
}) {
  return (
    <label className={`flex cursor-pointer items-center gap-3 rounded-[1.1rem] border p-3 transition ${
      checked ? "border-gringo-gold bg-gringo-gold/12" : "border-white/10 bg-white/5 hover:border-white/24"
    }`}>
      <input
        type="radio"
        name="delivery-method"
        checked={checked}
        onChange={onSelect}
        className="h-4 w-4 accent-gringo-gold"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-black text-gringo-cream">{title}</span>
        <span className="mt-0.5 block text-xs text-gringo-cream/54">{text}</span>
      </span>
      <span className="text-sm font-black text-gringo-gold">{price}</span>
    </label>
  );
}
