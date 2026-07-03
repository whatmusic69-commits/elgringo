import { MapPin } from "lucide-react";
import type { SiteCopy } from "@/data/i18n";

export function VisitStoreBanner({ copy }: { copy: SiteCopy["visit"] }) {
  return (
    <section id="visit" className="cream-section px-0 pb-20 md:pb-28">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-[2rem] bg-gringo-dark px-6 py-14 text-gringo-cream shadow-warm-xl md:px-12 md:py-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(224,85,43,0.38),transparent_28%),linear-gradient(135deg,rgba(243,234,220,0.1),transparent_44%)]" />
          <div className="absolute right-10 top-9 hidden h-64 w-[25rem] rotate-2 rounded-[2rem] border border-white/10 bg-gradient-to-br from-gringo-cream/16 via-gringo-gold/12 to-gringo-red-orange/18 p-5 shadow-2xl md:block">
            <div className="grid h-full grid-cols-3 gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-[#c94a24] to-[#281108]" />
              <div className="rounded-2xl bg-gradient-to-br from-[#d6a24a] to-[#17100b]" />
              <div className="rounded-2xl bg-gradient-to-br from-[#2d5f36] to-[#11100d]" />
              <div className="col-span-2 rounded-2xl bg-gradient-to-r from-white/18 to-white/5" />
              <div className="hero-sauce scale-[0.55]" />
            </div>
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="display-heading text-5xl font-bold leading-none md:text-7xl">
              {copy.title}
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-gringo-cream/72">
              {copy.text}
            </p>
            <a
              href="#"
              className="mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gringo-red-orange px-6 text-sm font-black uppercase tracking-[0.14em] text-white shadow-ember transition hover:-translate-y-1 hover:bg-gringo-orange"
            >
              <MapPin size={18} /> {copy.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
