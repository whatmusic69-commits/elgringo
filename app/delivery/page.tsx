import type { Metadata } from "next";
import { DeliveryClient } from "@/components/DeliveryClient";

export const metadata: Metadata = {
  title: "Delivery | El Gringo Country Store",
  description: "Delivery information for El Gringo Country Store orders via Omniva parcel machines."
};

export default function DeliveryPage() {
  return <DeliveryClient />;
}
