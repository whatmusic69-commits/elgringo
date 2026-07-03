import Image from "next/image";
import { Camera, MapPin, Phone, Share2 } from "lucide-react";
import type { SiteCopy } from "@/data/i18n";
import logoImage from "@/src/elgringo.png";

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
              <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-gringo-red-orange" /> {copy.address}</li>
              <li className="flex gap-3"><Phone size={18} className="shrink-0 text-gringo-red-orange" /> {copy.phone}</li>
              <li>{copy.email}</li>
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
