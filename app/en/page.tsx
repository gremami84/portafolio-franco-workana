import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("en");

export default function HomeEn() {
  return <LandingPage lang="en" />;
}
