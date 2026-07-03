import { ArrowRight, Star } from "lucide-react";
import type { SiteCopy } from "@/data/i18n";

export function Testimonials({ copy }: { copy: SiteCopy["testimonials"] }) {
  return (
    <section className="cream-section pb-20 md:pb-28">
      <div className="container-shell">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className="display-heading text-5xl font-bold leading-none text-gringo-dark md:text-7xl">
            {copy.title}
          </h2>
          <a href="#" className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-gringo-orange transition hover:text-gringo-dark">
            {copy.link} <ArrowRight size={17} />
          </a>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {copy.items.map((testimonial) => (
            <article key={testimonial.name} className="rounded-[1.5rem] border border-gringo-dark/8 bg-white/72 p-7 shadow-[0_18px_45px_rgba(25,18,12,0.1)]">
              <div className="mb-5 flex gap-1 text-gringo-gold">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="min-h-28 text-base font-semibold leading-7 text-gringo-dark/78">“{testimonial.text}”</p>
              <div className="mt-7 border-t border-gringo-dark/10 pt-5">
                <p className="font-black text-gringo-dark">{testimonial.name}</p>
                <p className="mt-1 text-sm font-semibold text-gringo-muted">{copy.source}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
