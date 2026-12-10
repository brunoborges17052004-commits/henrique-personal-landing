import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { ScrollMeter } from "@/components/scroll-meter";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { site } from "@/lib/site";
import "./globals.css";

const barlow = Barlow({ variable: "--font-barlow", subsets: ["latin"], weight: ["400", "500", "600"] });
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: site.brand,
  },
  title: {
    default: "Henrique Personal | Consultoria Online e Presencial",
    template: "%s | Henrique Personal",
  },
  description:
    "Personal trainer e atleta de fisiculturismo. Consultoria online e acompanhamento presencial na Zona Norte de São Paulo para ganhar massa muscular, perder gordura e conquistar qualidade de vida.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${barlow.variable} ${barlowCondensed.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
        <ScrollMeter />
      </body>
    </html>
  );
}
