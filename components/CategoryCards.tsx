import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/data/categories";

export function CategoryCards({
  title,
  viewAll,
  categories
}: {
  title: string;
  viewAll: string;
  categories: Category[];
}) {
  return (
    <section id="catalog" className="cream-section scroll-mt-8 py-20 md:py-28">
      <div className="container-shell">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="display-heading text-5xl font-bold leading-none text-gringo-dark md:text-7xl">
            {title}
          </h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {categories.map((category) => (
            <article
              key={category.title}
              className={`group relative min-h-[460px] overflow-hidden rounded-[1.75rem] bg-gradient-to-br ${category.tone} p-7 text-gringo-cream shadow-warm-xl transition duration-300 hover:-translate-y-2 hover:shadow-ember`}
            >
              <div className="absolute inset-0 bg-grain-texture opacity-80" />
              {category.flagImage ? (
                <div className="absolute right-[-24px] top-7 h-48 w-48 overflow-hidden rounded-full border border-white/25 bg-white/10 shadow-[0_24px_42px_rgba(0,0,0,0.35)] transition duration-300 group-hover:scale-105 md:h-52 md:w-52">
                  <Image
                    src={category.flagImage}
                    alt={`${category.title} flag`}
                    fill
                    sizes="208px"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <div className="absolute bottom-0 right-0 h-40 w-64 bg-gradient-to-tl from-gringo-gold/20 to-transparent blur-xl" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <span className="inline-flex rounded-full border border-white/18 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-gringo-gold">
                    {category.flag}
                  </span>
                  <h3 className="display-heading mt-7 text-7xl font-bold leading-none md:text-8xl">{category.title}</h3>
                  <p className="mt-4 max-w-[13rem] text-sm font-semibold leading-6 text-gringo-cream/62">
                    {category.description}
                  </p>
                </div>
                <div>
                  <ul className="mb-7 grid gap-2 text-sm font-semibold text-gringo-cream/76">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-gringo-red-orange" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/products?origin=${encodeURIComponent(category.title)}#product-list`}
                    className="inline-flex items-center gap-3 rounded-full bg-gringo-cream px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-gringo-dark transition group-hover:bg-gringo-gold"
                  >
                    {viewAll} <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
