import { ArrowRight } from "lucide-react";
import type { SiteCopy } from "@/data/i18n";
import type { Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function PopularProducts({
  copy,
  products
}: {
  copy: SiteCopy["popular"];
  products: Product[];
}) {
  return (
    <section id="products" className="cream-section py-20 md:py-28">
      <div className="container-shell">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className="display-heading text-5xl font-bold leading-none text-gringo-dark md:text-7xl">
            {copy.title}
          </h2>
          <a href="#" className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.14em] text-gringo-orange transition hover:text-gringo-dark">
            {copy.link} <ArrowRight size={17} />
          </a>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {products.map((product) => (
            <ProductCard
              key={product.name}
              product={product}
              addToCartLabel={copy.addToCart}
              badgeLabel={copy.badges[product.badge]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
