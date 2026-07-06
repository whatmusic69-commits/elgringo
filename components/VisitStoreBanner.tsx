import { MapPin } from "lucide-react";
import type { SiteCopy } from "@/data/i18n";

const googleMapsUrl =
  "https://www.google.com/maps/place/EL+GRINGO+Country+Store/@57.0446868,24.3140495,17z/data=!3m1!4b1!4m6!3m5!1s0x46eec9a7e365db33:0xefc8a7d5d841305f!8m2!3d57.0446868!4d24.3166244!16s%2Fg%2F11frdzm6pn?entry=ttu";

const mapEmbedUrl =
  "https://www.google.com/maps?q=57.0446868,24.3166244&z=16&output=embed";

export function VisitStoreBanner({ copy }: { copy: SiteCopy["visit"] }) {
  return (
    <section id="visit" className="cream-section px-0 pb-20 md:pb-28">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-[2rem] bg-gringo-dark p-6 text-gringo-cream shadow-warm-xl md:p-8 lg:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(224,85,43,0.38),transparent_28%),linear-gradient(135deg,rgba(243,234,220,0.1),transparent_44%)]" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="py-8 md:py-12">
              <h2 className="display-heading text-5xl font-bold leading-none md:text-7xl">
                {copy.title}
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-8 text-gringo-cream/72">
                {copy.text}
              </p>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gringo-red-orange px-6 text-sm font-black uppercase tracking-[0.14em] text-white shadow-ember transition hover:-translate-y-1 hover:bg-gringo-orange"
              >
                <MapPin size={18} /> {copy.cta}
              </a>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative block overflow-hidden rounded-[1.5rem] border border-white/12 bg-gringo-cream/8 p-3 shadow-2xl transition hover:-translate-y-1 hover:border-gringo-gold/50"
              aria-label="Open EL GRINGO Country Store in Google Maps"
            >
              <div className="relative h-[300px] overflow-hidden rounded-[1.1rem] bg-gringo-surface md:h-[360px]">
                <iframe
                  title="EL GRINGO Country Store map"
                  src={mapEmbedUrl}
                  className="absolute inset-0 h-full w-full border-0 grayscale-[0.12] saturate-[0.95]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="absolute left-6 top-6 rounded-full bg-gringo-dark/82 px-4 py-2 text-xs font-black uppercase tracking-[0.16em] text-gringo-gold shadow-ember backdrop-blur">
                EL GRINGO Country Store
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl bg-gringo-cream/92 px-4 py-3 text-sm font-bold text-gringo-dark shadow-2xl backdrop-blur">
                <span className="flex items-center gap-2">
                  <MapPin size={17} className="text-gringo-red-orange" />
                  57.0446868, 24.3166244
                </span>
                <span className="hidden text-gringo-gold transition group-hover:text-gringo-red-orange sm:inline">
                  Google Maps
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
