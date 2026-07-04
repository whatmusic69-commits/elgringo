import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About El Gringo | Country Store",
  description: "Learn more about El Gringo Country Store and its American, Mexican and European product selection."
};

export default function AboutPage() {
  return <AboutClient />;
}
