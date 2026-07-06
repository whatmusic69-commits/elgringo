import Image from "next/image";
import { Camera, MapPin, Phone, Share2 } from "lucide-react";
import type { SiteCopy } from "@/data/i18n";
import logoImage from "@/src/elgringo.png";

const whatsappUrl = "https://wa.link/5wk9wl";
const googleMapsUrl =
  "https://www.google.com/maps/place/EL+GRINGO+Country+Store/@57.0446868,24.3140495,17z/data=!3m1!4b1!4m6!3m5!1s0x46eec9a7e365db33:0xefc8a7d5d841305f!8m2!3d57.0446868!4d24.3166244!16s%2Fg%2F11frdzm6pn?entry=ttu";

export function Footer({ copy }: { copy: SiteCopy["footer"] }) {
  return (
    <footer className="bg-gringo-dark py-14 text-gringo-cream">
      <div className="container-shell">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-[1.25fr_0.8fr_1fr_1.1fr_0.8fr]">
          <div>
            <a href="#" className="flex items-center gap-4">
              <span className="relative h-16 w-28 overflow-hidden md:h-20 md:w-36">
                <Image
                  src={logoImage}
                  alt="El Gringo Country Store logo"
                  fill
                  sizes="144px"
                  className="object-contain"
                />
              </span>
              <span className="leading-none">
                <span className="display-heading block text-[1.6rem] font-bold text-gringo-cream">EL GRINGO</span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-6 text-gringo-cream/56">
              {copy.description}
            </p>
          </div>

          <FooterList title={copy.catalogTitle} items={copy.catalog} />
          <FooterList title={copy.infoTitle} items={copy.info} />

          <div>
            <h3 className="mb-5 text-sm font-black uppercase tracking-[0.16em] text-gringo-gold">{copy.contactsTitle}</h3>
            <ul className="space-y-3 text-sm text-gringo-cream/62">
              <li>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-3 transition hover:text-gringo-red-orange"
                >
                  <MapPin size={18} className="shrink-0 text-gringo-red-orange" />
                  {copy.address}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-3 transition hover:text-gringo-red-orange"
                >
                  <Phone size={18} className="shrink-0 text-gringo-red-orange" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${copy.email}`} className="transition hover:text-gringo-red-orange">
                  {copy.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-black uppercase tracking-[0.16em] text-gringo-gold">{copy.followTitle}</h3>
            <div className="flex gap-3">
              <a href="#" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-gringo-cream transition hover:border-gringo-red-orange hover:text-gringo-red-orange" aria-label="Instagram">
                <Camera size={19} />
              </a>
              <a href="#" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-gringo-cream transition hover:border-gringo-red-orange hover:text-gringo-red-orange" aria-label="Facebook">
                <Share2 size={19} />
              </a>
            </div>
          </div>
        </div>
        <p className="pt-7 text-sm text-gringo-cream/42">{copy.copyright}</p>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-5 text-sm font-black uppercase tracking-[0.16em] text-gringo-gold">{title}</h3>
      <ul className="space-y-3 text-sm text-gringo-cream/62">
        {items.map((item) => (
          <li key={item}>
            <a href="#" className="transition hover:text-gringo-red-orange">{item}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
