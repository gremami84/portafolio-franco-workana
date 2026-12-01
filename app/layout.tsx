import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { themeColor, themeInitScript } from "@/lib/theme";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  variable: "--font-plex",
});

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
const vercelUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL ?? null;
const siteUrl = configuredUrl ?? (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000");

const title = "Franco Maldonado — Desarrollo Full-Stack, SaaS y WordPress";
const description =
  "Portafolio de Franco Maldonado: aplicaciones web, plataformas SaaS multiusuario y sitios WordPress listos para producir. Demo interactiva sin registro.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Franco Maldonado · Portafolio",
  authors: [{ name: "Franco Maldonado" }],
  creator: "Franco Maldonado",
  keywords: [
    "Franco Maldonado",
    "desarrollador full-stack",
    "plataformas SaaS",
    "PWA",
    "Next.js",
    "Supabase",
    "WordPress",
    "WooCommerce",
    "portafolio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Franco Maldonado · Portafolio",
    title,
    description,
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Franco Maldonado — Aplicaciones web, plataformas SaaS y sitios WordPress.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: themeColor.light,
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      data-mode="light"
      data-accent="emerald"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
