import Image from "next/image";
import { Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import type { Language, SiteCopy } from "@/data/i18n";
import logoImage from "@/src/elgringo.png";

export function Header({
  copy,
  language,
  onLanguageChange
}: {
  copy: SiteCopy;
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  return (
    <header className="absolute left-0 right-0 top-0 z-30 border-b border-white/10 bg-gringo-dark/35 backdrop-blur-md">
      <div className="container-shell flex h-20 items-center justify-between gap-4 md:h-24">
        <button
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-gringo-cream transition hover:border-gringo-gold hover:text-gringo-gold lg:hidden"
          aria-label={copy.header.openNavigation}
        >
          <Menu size={22} />
        </button>

        <a href="#" className="flex items-center gap-4">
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
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {copy.nav.map((item) => (
            <a
              href="#"
              key={item}
              className="text-sm font-bold uppercase tracking-[0.12em] text-gringo-cream/78 transition hover:text-gringo-gold"
            >
              {item}
            </a>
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
          <button
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 text-gringo-cream transition hover:border-gringo-gold hover:text-gringo-gold md:flex"
            aria-label={copy.header.search}
          >
            <Search size={20} />
          </button>
          <button
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 text-gringo-cream transition hover:border-gringo-gold hover:text-gringo-gold md:flex"
            aria-label={copy.header.account}
          >
            <UserRound size={20} />
          </button>
          <button
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gringo-red-orange text-white shadow-ember transition hover:-translate-y-0.5 hover:bg-gringo-orange"
            aria-label={copy.header.cart}
          >
            <ShoppingBag size={20} />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gringo-gold px-1 text-[0.68rem] font-black text-gringo-dark">
              3
            </span>
          </button>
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
