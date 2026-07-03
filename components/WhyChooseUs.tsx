import { BadgeCheck, HeartHandshake, Package, Store, Truck } from "lucide-react";
import type { SiteCopy } from "@/data/i18n";

const reasonIcons = [BadgeCheck, Package, Truck, Store, HeartHandshake];

export function WhyChooseUs({ copy }: { copy: SiteCopy["why"] }) {
  return (
    <section className="bg-gringo-dark py-20 text-gringo-cream md:py-28">
      <div className="container-shell">
        <div className="mb-11 max-w-3xl">
          <span className="mb-4 block text-xs font-black uppercase tracking-[0.22em] text-gringo-gold">
            {copy.label}
          </span>
          <h2 className="display-heading text-5xl font-bold leading-none md:text-7xl">
            {copy.title}
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {copy.reasons.map((reason, index) => {
            const Icon = reasonIcons[index] ?? BadgeCheck;

            return (
              <article
                key={reason.title}
                className="min-h-[230px] rounded-[1.35rem] border border-white/10 bg-gringo-surface p-6 transition duration-300 hover:-translate-y-2 hover:border-gringo-gold/55 hover:bg-[#17140f] hover:shadow-ember"
              >
                <span className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-gringo-red-orange/15 text-gringo-red-orange">
                  <Icon size={24} />
                </span>
                <h3 className="text-base font-black uppercase leading-tight text-gringo-cream">{reason.title}</h3>
                <p className="mt-3 text-sm leading-6 text-gringo-cream/58">{reason.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
