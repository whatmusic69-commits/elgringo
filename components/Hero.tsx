import { ArrowRight, PackageCheck, Star, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { SiteCopy } from "@/data/i18n";

const benefitIcons = [Truck, PackageCheck, Star];

export function Hero({ copy }: { copy: SiteCopy["hero"] }) {
  return (
    <section className="hero-texture shelf-lines relative min-h-[760px] overflow-hidden pt-32 md:min-h-[720px] md:pt-36">
      <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0_54%,rgba(243,234,220,0.08)_54%_55%,transparent_55%)]" />
      <div className="absolute right-[-120px] top-24 h-[420px] w-[420px] rounded-full bg-gringo-red-orange/25 blur-3xl" />
      <div className="absolute bottom-[-160px] left-1/4 h-[360px] w-[520px] rounded-full bg-gringo-gold/15 blur-3xl" />
      <div className="container-shell relative z-10 grid min-h-[600px] items-center gap-10 lg:grid-cols-[1.04fr_0.96fr]">
        <div className="max-w-3xl pb-32 pt-10 md:pb-24">
          <div className="mb-6 inline-flex items-center gap-3 border-l-4 border-gringo-red-orange bg-white/7 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-gringo-gold">
            {copy.label}
          </div>
          <h1 className="display-heading max-w-[800px] text-[3.75rem] font-bold leading-[0.94] text-gringo-cream sm:text-[5.35rem] lg:text-[6.65rem]">
            <span className="block">{copy.titleTop}</span>
            <span className="block text-gringo-red-orange">{copy.titleAccent}</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-gringo-cream/78">
            {copy.description}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/products#product-list"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gringo-red-orange px-7 text-sm font-black uppercase tracking-[0.14em] text-white shadow-ember transition hover:-translate-y-1 hover:bg-gringo-orange"
            >
              {copy.primaryCta} <ArrowRight size={18} />
            </Link>
            <a
              href="#visit"
              className="inline-flex min-h-14 items-center justify-center rounded-full border border-gringo-cream/25 px-7 text-sm font-black uppercase tracking-[0.14em] text-gringo-cream transition hover:-translate-y-1 hover:border-gringo-gold hover:text-gringo-gold"
            >
              {copy.secondaryCta}
            </a>
          </div>
        </div>

        <div className="relative hidden min-h-[520px] lg:block">
          <ProductShowcase />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-20 border-y border-white/10 bg-gringo-dark/82 backdrop-blur-md">
        <div className="container-shell grid gap-0 md:grid-cols-3">
          {copy.benefits.map((benefit, index) => {
            const Icon = benefitIcons[index] ?? Truck;

            return (
            <div key={benefit.title} className="flex items-center gap-4 border-white/10 py-5 md:border-r md:px-7 md:last:border-r-0">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gringo-gold/13 text-gringo-gold">
                <Icon size={22} />
              </span>
              <span>
                <span className="block font-black uppercase text-gringo-cream">{benefit.title}</span>
                <span className="text-sm text-gringo-cream/62">{benefit.text}</span>
              </span>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProductShowcase() {
  return (
    <div className="absolute right-[-18px] top-0 h-[540px] w-[520px]">
      <div className="absolute inset-x-8 bottom-6 h-20 rounded-full bg-black/55 blur-2xl" />
      <div className="absolute right-12 top-12 h-[430px] w-[360px] rotate-3 rounded-[2.5rem] border border-white/12 bg-gradient-to-br from-white/10 via-white/5 to-transparent shadow-warm-xl backdrop-blur-sm" />
      <div className="absolute left-[-150px] top-[-36px] h-[620px] w-[500px] rotate-[-11deg] transition duration-300 hover:rotate-[-7deg]">
        <Image
          src="/products/takis-fuego.png"
          alt="Takis Fuego"
          fill
          sizes="500px"
          className="object-contain drop-shadow-[0_34px_34px_rgba(0,0,0,0.48)]"
          priority
        />
      </div>
      <div className="absolute right-8 top-4 h-[300px] w-[205px] rotate-[9deg] transition duration-300 hover:rotate-[5deg]">
        <Image
          src="/products/doritos.png"
          alt="Doritos Nacho Cheese"
          fill
          sizes="205px"
          className="object-contain drop-shadow-[0_32px_30px_rgba(0,0,0,0.48)]"
        />
      </div>
      <div className="absolute bottom-12 left-44 h-[260px] w-[150px] rotate-[-5deg] transition duration-300 hover:rotate-[-2deg]">
        <Image
          src="/products/dr-pepper-classic.png"
          alt="Dr Pepper Classic"
          fill
          sizes="150px"
          className="object-contain drop-shadow-[0_30px_28px_rgba(0,0,0,0.48)]"
        />
      </div>
      <div className="absolute bottom-10 right-8 h-[390px] w-[195px] rotate-[8deg] transition duration-300 hover:rotate-[4deg]">
        <Image
          src="/products/tapatio-hot-sauce.png"
          alt="Tapatio Hot Sauce"
          fill
          sizes="195px"
          className="object-contain drop-shadow-[0_30px_28px_rgba(0,0,0,0.48)]"
        />
      </div>
      <div className="absolute bottom-[-8px] right-28 h-[190px] w-[190px] rotate-[-7deg] transition duration-300 hover:rotate-[-3deg]">
        <Image
          src="/products/old-el-paso-taco-kit.png"
          alt="Old El Paso Taco Kit"
          fill
          sizes="190px"
          className="object-contain drop-shadow-[0_30px_28px_rgba(0,0,0,0.48)]"
        />
      </div>
      <div className="absolute bottom-10 left-8 h-[150px] w-[240px] rotate-[12deg] transition duration-300 hover:rotate-[7deg]">
        <Image
          src="/products/reeses-cups.png"
          alt="Reese's Peanut Butter Cups"
          fill
          sizes="240px"
          className="object-contain drop-shadow-[0_28px_26px_rgba(0,0,0,0.45)]"
        />
      </div>
    </div>
  );
}
