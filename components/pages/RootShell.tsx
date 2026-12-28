import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import { pick, type Lang } from "@/lib/lang";
import { LangProvider } from "@/lib/useLang";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const siteMetadata = (lang: Lang): Metadata => ({
  title: "Sebenarnya.my",
  description: pick(lang, "Semakan berasaskan fakta, pengesahan bersumberkan maklumat rasmi.", "Checks based on facts, verified with official information."),
});

export const viewport: Viewport = { themeColor: "#fafafa", viewportFit: "cover" };

/** The document around every page. Each language has its own root layout: app/(ms) and app/en. */
export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={inter.variable} data-scroll-behavior="smooth">
      <body>
        <LangProvider lang={lang}>{children}</LangProvider>
      </body>
    </html>
  );
}
