import type { Metadata } from "next";
import { CartClient } from "@/components/CartClient";

export const metadata: Metadata = {
  title: "Grozs | El Gringo Country Store",
  description: "Review your El Gringo shopping cart and prepare the order."
};

export default function CartPage() {
  return <CartClient />;
}
