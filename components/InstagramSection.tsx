import type { CSSProperties } from "react";
import { ArrowRight, Camera } from "lucide-react";
import type { SiteCopy } from "@/data/i18n";

const tileColors = [
  ["#c94a24", "#36140b"],
  ["#5630c5", "#e0552b"],
  ["#331011", "#b5192d"],
  ["#3a2112", "#c94a24"],
  ["#11100d", "#d6a24a"]
];

const instagramUrl = "https://www.instagram.com/elgringoveikals/";

export function InstagramSection({ copy }: { copy: SiteCopy["instagram"] }) {
  return (
    <section className="cream-section py-20 md:py-28">
      <div className="container-shell">
        <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="display-heading text-5xl font-bold leading-none text-gringo-dark md:text-7xl">
              {copy.title}
            </h2>
            <p className="mt-3 text-lg font-bold text-gringo-orange">{copy.subtitle}</p>
          </div>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-gringo-orange transition hover:text-gringo-dark"
          >
            {copy.cta} <ArrowRight size={17} />
          </a>
        </div>
        <div className="flex snap-x gap-4 overflow-x-auto pb-3 md:grid md:grid-cols-5 md:overflow-visible md:pb-0">
          {tileColors.map(([one, two], index) => {
            const label = copy.tiles[index] ?? copy.post;

            return (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              key={`${one}-${two}-${label}`}
              className="photo-tile group relative flex aspect-square min-w-[72%] snap-start items-end overflow-hidden rounded-[1.5rem] p-5 shadow-warm-xl transition hover:-translate-y-2 md:min-w-0"
              style={
                {
                  "--tile-one": one,
                  "--tile-two": two
                } as CSSProperties
              }
              aria-label={`${copy.post} ${index + 1}`}
            >
              <span className="absolute inset-x-7 top-8 h-24 rounded-2xl bg-white/14 backdrop-blur-sm" />
              <span className="display-heading absolute bottom-7 right-5 text-4xl font-bold text-white/22">{label}</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/18 text-white backdrop-blur transition group-hover:bg-gringo-red-orange">
                <Camera size={20} />
              </span>
            </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
