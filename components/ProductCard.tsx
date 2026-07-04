import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/data/products";

const badgeStyles: Record<Product["badge"], string> = {
  "Best Seller": "bg-gringo-gold text-gringo-dark",
  Hot: "bg-gringo-red-orange text-white",
  New: "bg-gringo-dark text-gringo-cream",
  "TOP PRECE": "bg-gringo-gold text-gringo-dark"
};

const imageStyles: Record<string, { frame: string; lift: string }> = {
  takis: {
    frame: "h-[156px] w-[190px]",
    lift: "translate-y-1"
  },
  "dr pepper": {
    frame: "h-[170px] w-[112px]",
    lift: "translate-y-1"
  },
  tapatio: {
    frame: "h-[174px] w-[104px]",
    lift: "translate-y-1"
  },
  reeses: {
    frame: "h-[124px] w-[190px]",
    lift: "translate-y-2"
  },
  "old el paso": {
    frame: "h-[162px] w-[162px]",
    lift: "translate-y-1"
  }
};

export function ProductCard({
  product,
  addToCartLabel,
  badgeLabel
}: {
  product: Product;
  addToCartLabel: string;
  badgeLabel: string;
}) {
  const priceLabel = typeof product.price === "number" ? `€${product.price.toFixed(2)}` : product.price;
  const productKey = product.name.toLowerCase().includes("takis")
    ? "takis"
    : product.name.toLowerCase().includes("dr pepper")
      ? "dr pepper"
      : product.name.toLowerCase().includes("tapatio")
        ? "tapatio"
        : product.name.toLowerCase().includes("reese")
          ? "reeses"
          : product.name.toLowerCase().includes("old el paso")
            ? "old el paso"
            : "";
  const imageStyle = imageStyles[productKey] ?? {
    frame: "h-[158px] w-[158px]",
    lift: "translate-y-1"
  };
  const productHref = product.slug ? `/products/${product.slug}` : undefined;
  const imageContent = product.hasImage ? (
    <div className={`relative z-10 ${imageStyle.frame} ${imageStyle.lift} transition duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]`}>
      <Image
        src={product.image}
        alt={product.name}
        fill
        sizes="(max-width: 768px) 50vw, 220px"
        className="object-contain drop-shadow-[0_20px_20px_rgba(24,12,8,0.28)]"
      />
    </div>
  ) : (
    <div className="premium-product flex h-[76%] w-[58%] rotate-3 items-center justify-center px-4 text-center transition group-hover:rotate-0 group-hover:scale-105">
      <span className="display-heading text-2xl font-bold leading-none text-white drop-shadow md:text-3xl">
        {product.name.split(" ")[0]}
      </span>
    </div>
  );

  return (
    <article className="group relative overflow-hidden rounded-[1.5rem] border border-gringo-dark/8 bg-white/78 p-4 shadow-[0_18px_45px_rgba(25,18,12,0.1)] transition duration-300 hover:-translate-y-2 hover:border-gringo-red-orange/55 hover:shadow-ember">
      <span className={`absolute left-5 top-5 z-10 rounded-full px-3 py-1.5 text-[0.68rem] font-black uppercase tracking-[0.12em] ${badgeStyles[product.badge]}`}>
        {badgeLabel}
      </span>
      <div className="relative mb-5 flex h-[220px] items-end justify-center overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-gringo-dark/5 via-white/30 to-gringo-gold/18 px-4 pb-5">
        <div className="absolute left-5 right-5 top-4 h-16 rounded-full bg-white/38 blur-2xl" />
        <div className="absolute bottom-[18px] h-7 w-[70%] rounded-full bg-gringo-dark/18 blur-md transition group-hover:w-[76%]" />
        {productHref ? <Link href={productHref} className="relative z-10 contents">{imageContent}</Link> : imageContent}
      </div>
      <div className="flex min-h-[96px] items-end justify-between gap-4">
        <div>
          <h3 className="text-base font-black leading-snug text-gringo-dark">
            {productHref ? (
              <Link href={productHref} className="transition hover:text-gringo-red-orange">
                {product.name}
              </Link>
            ) : (
              product.name
            )}
          </h3>
          <p className="mt-2 text-2xl font-black text-gringo-red-orange">{priceLabel}</p>
        </div>
        <button
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gringo-red-orange text-white shadow-ember transition hover:-translate-y-0.5 hover:bg-gringo-orange"
          aria-label={`${addToCartLabel}: ${product.name}`}
        >
          <ShoppingCart size={19} />
        </button>
      </div>
    </article>
  );
}
