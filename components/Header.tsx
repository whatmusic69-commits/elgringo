"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { Language, SiteCopy } from "@/data/i18n";
import type { Product } from "@/data/products";
import { products } from "@/data/products";
import logoImage from "@/src/elgringo.png";

const searchableProducts: Product[] = [
  ...products,
  {
    name: "Doritos Nacho Cheese",
    price: "€2.49",
    badge: "Hot",
    image: "/products/doritos.png",
    hasImage: true,
    colors: ["#e0552b", "#d6a24a"],
    category: "Snacks",
    brand: "Doritos",
    origin: "USA"
  },
  {
    name: "Cheetos Flamin' Hot",
    price: "€2.79",
    badge: "New",
    image: "",
    colors: ["#e0552b", "#c94a24"],
    category: "Snacks",
    brand: "Cheetos",
    origin: "USA"
  },
  {
    name: "Ruffles Sour Cream & Onion",
    price: "€2.59",
    badge: "New",
    image: "",
    colors: ["#203118", "#d6a24a"],
    category: "Snacks",
    brand: "Ruffles",
    origin: "Europe"
  },
  {
    name: "Lay's Classic",
    price: "€2.39",
    badge: "Best Seller",
    image: "",
    colors: ["#f1c24d", "#c94a24"],
    category: "Snacks",
    brand: "Lay's",
    origin: "Europe"
  }
];

function productPrice(product: Product) {
  return typeof product.price === "number" ? `€${product.price.toFixed(2)}` : product.price;
}

function productHref(product: Product) {
  return product.slug ? `/products/${product.slug}` : `/products?search=${encodeURIComponent(product.name)}#product-list`;
}

export function Header({
  copy,
  language,
  onLanguageChange
}: {
  copy: SiteCopy;
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return searchableProducts.slice(0, 4);
    }

    return searchableProducts
      .filter((product) =>
        [product.name, product.brand, product.category, product.origin, product.flavour]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(normalizedQuery))
      )
      .slice(0, 5);
  }, [query]);

  return (
    <header className="absolute left-0 right-0 top-0 z-30 border-b border-white/10 bg-gringo-dark/35 backdrop-blur-md">
      <div className="container-shell flex h-20 items-center justify-between gap-4 md:h-24">
        <button
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-gringo-cream transition hover:border-gringo-gold hover:text-gringo-gold lg:hidden"
          aria-label={copy.header.openNavigation}
        >
          <Menu size={22} />
        </button>

        <button
          type="button"
          onClick={() => {
            window.location.href = "/";
          }}
          className="flex items-center gap-4 text-left"
        >
          <span className="relative h-16 w-28 overflow-hidden md:h-20 md:w-36">
            <Image
              src={logoImage}
              alt="El Gringo Country Store logo"
              fill
              sizes="144px"
              className="object-contain"
              priority
            />
          </span>
          <span className="leading-none">
            <span className="display-heading block text-[1.45rem] font-bold tracking-normal text-gringo-cream md:text-[1.7rem]">
              EL GRINGO
            </span>
            <span className="block text-[0.62rem] font-bold uppercase tracking-[0.24em] text-gringo-gold">
              {copy.header.logoSubtitle}
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-8 lg:flex">
          {copy.nav.map((item, index) => (
            <Link
              href={
                index === 0
                  ? "/#catalog"
                  : index === 1
                    ? "/about"
                    : index === 2
                      ? "/delivery"
                      : index === 3
                        ? "/contacts"
                        : "/products"
              }
              key={item}
              className="text-sm font-bold uppercase tracking-[0.12em] text-gringo-cream/78 transition hover:text-gringo-gold"
            >
              {item}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden rounded-full border border-white/15 bg-white/5 p-1 md:flex">
            {(["lv", "en"] as const).map((item) => (
              <button
                key={item}
                onClick={() => onLanguageChange(item)}
                className={`h-9 rounded-full px-3 text-xs font-black uppercase tracking-[0.12em] transition ${
                  language === item
                    ? "bg-gringo-gold text-gringo-dark"
                    : "text-gringo-cream/62 hover:text-gringo-gold"
                }`}
                aria-pressed={language === item}
              >
                {item === "lv" ? "LV" : "EN"}
              </button>
            ))}
          </div>
          <div className="relative hidden md:block">
            <button
              onClick={() => setIsSearchOpen((current) => !current)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-gringo-cream transition hover:border-gringo-gold hover:text-gringo-gold"
              aria-label={copy.header.search}
              aria-expanded={isSearchOpen}
            >
              <Search size={20} />
            </button>
            {isSearchOpen ? (
              <div className="absolute right-0 top-[calc(100%+12px)] w-[360px] rounded-[1.25rem] border border-gringo-dark/10 bg-white p-4 text-gringo-dark shadow-[0_22px_55px_rgba(7,6,4,0.28)]">
                <div className="flex items-center gap-2 rounded-full border border-gringo-dark/10 bg-gringo-cream/70 px-4">
                  <Search size={17} className="text-gringo-dark/42" />
                  <input
                    autoFocus
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Meklēt produktus..."
                    className="h-11 min-w-0 flex-1 bg-transparent text-sm font-semibold text-gringo-dark outline-none placeholder:text-gringo-dark/38"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      setQuery("");
                    }}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-gringo-dark/50 transition hover:bg-gringo-dark hover:text-gringo-cream"
                    aria-label="Aizvērt meklēšanu"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="mt-3 grid gap-2">
                  {searchResults.length > 0 ? (
                    searchResults.slice(0, 4).map((product) => (
                      <Link
                        key={product.name}
                        href={productHref(product)}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setQuery("");
                        }}
                        className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-gringo-cream"
                      >
                        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gringo-cream">
                          {product.hasImage ? (
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="48px"
                              className="object-contain p-1.5"
                            />
                          ) : (
                            <span className="display-heading text-base font-bold text-gringo-red-orange">{product.name.slice(0, 2)}</span>
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-black">{product.name}</span>
                          <span className="mt-0.5 block text-xs font-semibold text-gringo-dark/52">
                            {product.category} · {productPrice(product)}
                          </span>
                        </span>
                      </Link>
                    ))
                  ) : (
                    <div className="rounded-2xl bg-gringo-cream p-3 text-sm font-semibold text-gringo-dark/58">
                      Nekas nav atrasts.
                    </div>
                  )}
                </div>
              </div>
            ) : null}
          </div>
          <Link
            href="/cart"
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gringo-red-orange text-white shadow-ember transition hover:-translate-y-0.5 hover:bg-gringo-orange"
            aria-label={copy.header.cart}
          >
            <ShoppingBag size={20} />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gringo-gold px-1 text-[0.68rem] font-black text-gringo-dark">
              3
            </span>
          </Link>
        </div>
      </div>
      <div className="container-shell flex pb-3 md:hidden">
        <div className="ml-auto rounded-full border border-white/15 bg-white/5 p-1">
          {(["lv", "en"] as const).map((item) => (
            <button
              key={item}
              onClick={() => onLanguageChange(item)}
              className={`h-8 rounded-full px-3 text-[0.68rem] font-black uppercase tracking-[0.12em] transition ${
                language === item
                  ? "bg-gringo-gold text-gringo-dark"
                  : "text-gringo-cream/62 hover:text-gringo-gold"
              }`}
              aria-pressed={language === item}
            >
              {item === "lv" ? "LV" : "EN"}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
