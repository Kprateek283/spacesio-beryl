import { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = buildMetadata({
  path: "/about",
  title: "About",
  description: "Materials with purpose. Our story, philosophy, and expertise in New Delhi.",
});

export default function AboutPage() {
  return <AboutContent />;
}
