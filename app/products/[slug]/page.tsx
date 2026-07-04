import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPageClient } from "@/components/ProductPageClient";
import { products } from "@/data/products";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function findProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);

  if (!product) {
    return {
      title: "Product not found | El Gringo"
    };
  }

  const price = typeof product.price === "number" ? `€${product.price.toFixed(2)}` : product.price;

  return {
    title: `${product.name} | El Gringo Country Store`,
    description: `${product.name} ${price}. ${product.category} by ${product.brand}.`,
    openGraph: {
      title: `${product.name} | El Gringo Country Store`,
      description: product.description,
      images: [
        {
          url: product.image,
          alt: product.name
        }
      ]
    }
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = findProduct(slug);

  if (!product) {
    notFound();
  }

  return <ProductPageClient product={product} />;
}
