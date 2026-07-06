import { ArrowRight, Mail, Plus } from "lucide-react";
import Link from "next/link";
import type { SiteCopy } from "@/data/i18n";

export function BrandStorySections({
  brands,
  promo,
  arrivals,
  faq,
  newsletter
}: {
  brands: SiteCopy["brands"];
  promo: SiteCopy["promo"];
  arrivals: SiteCopy["arrivals"];
  faq: SiteCopy["faq"];
  newsletter: SiteCopy["newsletter"];
}) {
  return (
    <>
      <section className="cream-section py-16 md:py-24">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
            <div>
              <h2 className="display-heading text-5xl font-bold leading-none text-gringo-dark md:text-7xl">
                {brands.title}
              </h2>
              <p className="mt-4 max-w-md text-base font-semibold leading-7 text-gringo-muted">{brands.subtitle}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {brands.items.map((brand, index) => (
                <Link
                  href={`/products?brand=${encodeURIComponent(brand)}#product-list`}
                  key={brand}
                  className="group flex min-h-24 items-center justify-center rounded-[1.25rem] border border-gringo-dark/10 bg-white/70 px-4 text-center shadow-[0_14px_36px_rgba(25,18,12,0.08)] transition hover:-translate-y-1 hover:border-gringo-red-orange/45 hover:bg-gringo-dark"
                >
                  <span className={`display-heading text-3xl font-bold leading-none transition group-hover:text-gringo-cream ${index % 3 === 0 ? "text-gringo-red-orange" : "text-gringo-dark"}`}>
                    {brand}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gringo-dark py-16 text-gringo-cream md:py-24">
        <div className="container-shell grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-[2rem] bg-gringo-red-orange p-8 shadow-ember md:p-12">
            <div className="absolute right-[-80px] top-[-80px] h-72 w-72 rounded-full bg-gringo-gold/35 blur-2xl" />
            <span className="relative z-10 block text-xs font-black uppercase leading-6 tracking-[0.24em] text-white/70">{promo.eyebrow}</span>
            <h2 className="display-heading relative z-10 mt-7 max-w-[42rem] text-7xl font-bold leading-[1.1] text-white md:text-8xl md:leading-[1.04]">
              {promo.title}
            </h2>
            <p className="relative z-10 mt-8 max-w-lg text-lg leading-9 text-white/78">{promo.text}</p>
            <a className="relative z-10 mt-10 inline-flex min-h-14 items-center gap-3 rounded-full bg-gringo-dark px-6 text-sm font-black uppercase tracking-[0.14em] text-white transition hover:-translate-y-1" href="#">
              {promo.cta} <ArrowRight size={18} />
            </a>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gringo-surface p-8 md:p-10">
            <h3 className="display-heading text-5xl font-bold leading-none text-gringo-cream">{arrivals.title}</h3>
            <p className="mt-4 text-base leading-7 text-gringo-cream/62">{arrivals.subtitle}</p>
            <div className="mt-8 grid gap-3">
              {arrivals.items.map((item) => (
                <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 transition hover:border-gringo-gold/50">
                  <span className="font-black text-gringo-cream">{item}</span>
                  <Plus size={18} className="text-gringo-gold" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cream-section py-16 md:py-24">
        <div className="container-shell grid gap-5 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="rounded-[2rem] bg-gringo-dark p-8 text-gringo-cream shadow-warm-xl md:p-10">
            <h2 className="display-heading text-6xl font-bold leading-none">{faq.title}</h2>
            <div className="mt-8 grid gap-4">
              {faq.items.map((item) => (
                <details key={item.question} className="group rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <summary className="cursor-pointer list-none font-black text-gringo-cream">
                    {item.question}
                  </summary>
                  <p className="mt-3 text-sm leading-6 text-gringo-cream/62">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-gringo-gold via-gringo-cream-dark to-gringo-red-orange p-8 text-gringo-dark shadow-warm-xl md:p-10">
            <div className="absolute right-8 top-8 h-36 w-36 rounded-full border border-gringo-dark/10 bg-white/18" />
            <Mail size={34} className="text-gringo-dark/70" />
            <h2 className="display-heading relative z-10 mt-8 max-w-xl text-5xl font-bold leading-none md:text-7xl">
              {newsletter.title}
            </h2>
            <p className="relative z-10 mt-5 max-w-xl text-base font-semibold leading-7 text-gringo-dark/70">
              {newsletter.text}
            </p>
            <form className="relative z-10 mt-8 flex flex-col gap-3 sm:flex-row">
              <input
                className="min-h-14 flex-1 rounded-full border border-gringo-dark/10 bg-white/80 px-5 text-sm font-bold text-gringo-dark outline-none placeholder:text-gringo-muted"
                placeholder={newsletter.placeholder}
                type="email"
              />
              <button className="min-h-14 rounded-full bg-gringo-dark px-7 text-sm font-black uppercase tracking-[0.14em] text-white transition hover:-translate-y-1" type="submit">
                {newsletter.cta}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
