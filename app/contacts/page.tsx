import type { Metadata } from "next";
import { ContactsClient } from "@/components/ContactsClient";

export const metadata: Metadata = {
  title: "Contacts | El Gringo Country Store",
  description: "Contact details, company information and contact form for El Gringo Country Store."
};

export default function ContactsPage() {
  return <ContactsClient />;
}
