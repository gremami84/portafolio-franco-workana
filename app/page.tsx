import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("es");

export default function Home() {
  return <LandingPage lang="es" />;
}
