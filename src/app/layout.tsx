import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import { TransitionReady } from "@/components/TransitionLink";
import { siteConfig } from "@/data/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const title = `${siteConfig.name} — ${siteConfig.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: title, template: `%s — ${siteConfig.name}` },
  description: siteConfig.bio,
  openGraph: {
    title,
    description: siteConfig.bio,
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} antialiased`}
    >
      <body className="font-sans">
        <Intro />
        <TransitionReady />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
