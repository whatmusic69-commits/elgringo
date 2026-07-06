import type { Metadata } from "next";
import { ProductsClient } from "@/components/ProductsClient";

export const metadata: Metadata = {
  title: "Veikals | El Gringo Country Store",
  description: "Browse El Gringo products with categories and filters for snacks, drinks, sauces and sweets."
};

type ProductsPageProps = {
  searchParams: Promise<{
    origin?: string;
    search?: string;
    brand?: string;
  }>;
};

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { origin, search, brand } = await searchParams;

  return <ProductsClient initialOrigin={origin} initialSearch={search} initialBrand={brand} />;
}
