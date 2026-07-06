"use client";

import { Filter, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { type Product, products } from "@/data/products";
import { type Language, translations } from "@/data/i18n";

const extraProducts: Product[] = [
  {
    name: "Doritos Nacho Cheese",
    price: "€2.49",
    badge: "Hot",
    image: "/products/doritos.png",
    hasImage: true,
    colors: ["#e0552b", "#d6a24a"],
    category: "Snacks",
    brand: "Doritos",
    weight: "100g",
    origin: "USA",
    flavour: "Nacho Cheese",
    inStock: true
  },
  {
    name: "Cheetos Flamin' Hot",
    price: "€2.79",
    badge: "New",
    image: "",
    colors: ["#e0552b", "#c94a24"],
    category: "Snacks",
    brand: "Cheetos",
    weight: "85g",
    origin: "USA",
    flavour: "Flamin' Hot",
    inStock: true
  },
  {
    name: "Ruffles Sour Cream & Onion",
    price: "€2.59",
    badge: "New",
    image: "",
    colors: ["#203118", "#d6a24a"],
    category: "Snacks",
    brand: "Ruffles",
    weight: "150g",
    origin: "Europe",
    flavour: "Sour Cream & Onion",
    inStock: true
  },
  {
    name: "Lay's Classic",
    price: "€2.39",
    badge: "Best Seller",
    image: "",
    colors: ["#f1c24d", "#c94a24"],
    category: "Snacks",
    brand: "Lay's",
    weight: "130g",
    origin: "Europe",
    flavour: "Classic",
    inStock: true
  }
];

const catalogProducts = [...products, ...extraProducts];
const categories = ["Visi", "Snacks", "Candy", "Drinks", "Sauces", "Meal Kits"];
const origins = ["Visas valstis", "USA", "Mexico", "Europe"];
const allBrands = [
  "Visi zīmoli",
  ...Array.from(new Set(catalogProducts.map((product) => product.brand).filter((brand): brand is string => Boolean(brand))))
];
const sortOptions = [
  { label: "Populārākie", value: "popular" },
  { label: "Cena augoši", value: "price-asc" },
  { label: "Cena dilstoši", value: "price-desc" }
];

function numericPrice(product: Product) {
  return typeof product.price === "number" ? product.price : Number(product.price.replace(/[^\d.]/g, ""));
}

export function ProductsClient({
  initialOrigin = "Visas valstis",
  initialSearch = "",
  initialBrand = "Visi zīmoli"
}: {
  initialOrigin?: string;
  initialSearch?: string;
  initialBrand?: string;
}) {
  const [language, setLanguage] = useState<Language>("lv");
  const [category, setCategory] = useState("Visi");
  const [origin, setOrigin] = useState(origins.includes(initialOrigin) ? initialOrigin : "Visas valstis");
  const [brand, setBrand] = useState(initialBrand);
  const [query, setQuery] = useState(initialSearch);
  const [sort, setSort] = useState("popular");
  const copy = translations[language];
  const brandOptions = allBrands.includes(brand) ? allBrands : [brand, ...allBrands];

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return catalogProducts
      .filter((product) => category === "Visi" || product.category === category)
      .filter((product) => origin === "Visas valstis" || product.origin === origin)
      .filter((product) => brand === "Visi zīmoli" || product.brand === brand)
      .filter((product) => {
        if (!normalizedQuery) {
          return true;
        }

        return [product.name, product.brand, product.category, product.flavour]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(normalizedQuery));
      })
      .toSorted((first, second) => {
        if (sort === "price-asc") {
          return numericPrice(first) - numericPrice(second);
        }

        if (sort === "price-desc") {
          return numericPrice(second) - numericPrice(first);
        }

        return 0;
      });
  }, [brand, category, origin, query, sort]);

  return (
    <main className="min-h-screen bg-gringo-dark">
      <Header copy={copy} language={language} onLanguageChange={setLanguage} />

      <section className="hero-texture shelf-lines relative overflow-hidden pt-28 text-gringo-cream md:pt-32">
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0_54%,rgba(243,234,220,0.08)_54%_55%,transparent_55%)]" />
        <div className="container-shell relative z-10 py-10 md:py-12">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 border-l-4 border-gringo-red-orange bg-white/7 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-gringo-gold">
              Veikals
            </div>
            <h1 className="display-heading text-[2.7rem] font-bold leading-[1.04] text-gringo-cream sm:text-[3.75rem] lg:text-[4.5rem]">
              El Gringo produktu katalogs
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-gringo-cream/76">
              Izvēlies uzkodas, dzērienus, mērces un saldumus no USA, Mexico un Europe plauktiem.
            </p>
          </div>
        </div>
      </section>

      <section id="product-list" className="cream-section scroll-mt-28 py-10 md:scroll-mt-32 md:py-16">
        <div className="container-shell grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="hidden self-start rounded-[1.5rem] border border-gringo-dark/10 bg-white/62 p-5 shadow-[0_18px_45px_rgba(25,18,12,0.08)] lg:block">
            <div className="mb-6 flex items-center gap-3 text-gringo-dark">
              <Filter size={20} />
              <h2 className="text-sm font-black uppercase tracking-[0.16em]">Filtri</h2>
            </div>
            <FilterGroup title="Kategorijas" options={categories} value={category} onChange={setCategory} />
            <FilterGroup title="Izcelsme" options={origins} value={origin} onChange={setOrigin} />
            <FilterGroup title="Zīmoli" options={brandOptions} value={brand} onChange={setBrand} />
          </aside>

          <div>
            <div className="mb-6 grid gap-3 rounded-[1.5rem] border border-gringo-dark/10 bg-white/62 p-4 shadow-[0_18px_45px_rgba(25,18,12,0.08)] md:grid-cols-[1fr_220px]">
              <label className="relative block">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gringo-dark/42" size={18} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Meklēt produktus"
                  className="h-12 w-full rounded-full border border-gringo-dark/10 bg-white/72 pl-11 pr-4 text-sm font-semibold text-gringo-dark outline-none transition focus:border-gringo-red-orange"
                />
              </label>
              <label className="relative block">
                <SlidersHorizontal className="absolute left-4 top-1/2 -translate-y-1/2 text-gringo-dark/42" size={18} />
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="h-12 w-full appearance-none rounded-full border border-gringo-dark/10 bg-white/72 pl-11 pr-4 text-sm font-black text-gringo-dark outline-none transition focus:border-gringo-red-orange"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mb-6 grid gap-3 lg:hidden">
              <div className="flex gap-2 overflow-x-auto pb-1">
                {categories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    className={`h-10 shrink-0 rounded-full px-4 text-xs font-black uppercase tracking-[0.12em] ${
                      category === item ? "bg-gringo-dark text-gringo-cream" : "bg-white/72 text-gringo-dark"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {origins.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setOrigin(item)}
                    className={`h-10 shrink-0 rounded-full px-4 text-xs font-black uppercase tracking-[0.12em] ${
                      origin === item ? "bg-gringo-red-orange text-white" : "bg-white/72 text-gringo-dark"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {brandOptions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setBrand(item)}
                    className={`h-10 shrink-0 rounded-full px-4 text-xs font-black uppercase tracking-[0.12em] ${
                      brand === item ? "bg-gringo-gold text-gringo-dark" : "bg-white/72 text-gringo-dark"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5 flex items-center justify-between gap-4 text-gringo-dark">
              <p className="text-sm font-black uppercase tracking-[0.16em]">{filteredProducts.length} produkti</p>
              <p className="hidden text-sm text-gringo-dark/54 md:block">Kategorijas un filtri strādā lokāli šajā katalogā.</p>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard
                    key={product.name}
                    product={product}
                    addToCartLabel={copy.popular.addToCart}
                    badgeLabel={copy.popular.badges[product.badge]}
                  />
                ))
              ) : (
                <div className="col-span-full rounded-[1.5rem] bg-white/72 p-8 text-center shadow-[0_18px_45px_rgba(25,18,12,0.08)]">
                  <h2 className="text-xl font-black text-gringo-dark">Šādu produktu nav</h2>
                  <p className="mt-3 text-sm leading-6 text-gringo-dark/58">
                    Pašlaik katalogā nav produktu ar izvēlēto filtru. Izvēlies citu zīmolu, kategoriju vai valsti.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer copy={copy.footer} />
    </main>
  );
}

function FilterGroup({
  title,
  options,
  value,
  onChange
}: {
  title: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="border-t border-gringo-dark/10 py-5 first:border-t-0 first:pt-0">
      <h3 className="mb-3 text-xs font-black uppercase tracking-[0.16em] text-gringo-dark/52">{title}</h3>
      <div className="grid gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`flex min-h-10 items-center justify-between rounded-full px-4 text-left text-sm font-bold transition ${
              value === option
                ? "bg-gringo-dark text-gringo-cream"
                : "bg-white/60 text-gringo-dark/72 hover:bg-white"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
