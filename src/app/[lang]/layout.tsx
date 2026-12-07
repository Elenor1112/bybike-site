import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Amiri, Bricolage_Grotesque, Cormorant_Garamond, Lalezar, Lilita_One, Readex_Pro } from "next/font/google";
import "../globals.css";
import { dirOf, hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-bricolage", display: "swap" });
const readex = Readex_Pro({ subsets: ["latin", "arabic"], variable: "--font-readex", display: "swap" });
const lilita = Lilita_One({ subsets: ["latin"], weight: "400", variable: "--font-lilita", display: "swap", preload: false });
const lalezar = Lalezar({ subsets: ["arabic", "latin"], weight: "400", variable: "--font-lalezar", display: "swap", preload: false });
// Serif pair for the booking page's "Evening Collection" moods (wedding / engagement / corporate).
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap", preload: false });
const amiri = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"], variable: "--font-amiri", display: "swap", preload: false });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  // On Vercel, link previews resolve against the project's own production URL (the custom domain once one is attached).
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return {
    metadataBase: new URL(host ? `https://${host}` : "https://bybikeeats.com"),
    // Pitch build: keep it out of search results until byBike signs off. Set SITE_INDEXABLE=true at launch.
    robots: process.env.SITE_INDEXABLE === "true" ? undefined : { index: false, follow: false },
    title: { default: dict.meta.title, template: "%s" },
    description: dict.meta.description,
    alternates: { languages: { en: "/en", ar: "/ar" } },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      images: [{ url: "/media/ig/ig-14.webp", width: 1080, height: 1427 }],
      locale: lang === "ar" ? "ar_EG" : "en_US",
      type: "website",
    },
  };
}

export const viewport: Viewport = { themeColor: "#FFD400", width: "device-width", initialScale: 1 };

// Runs before paint: enables JS-only styles and skips the intro for returning visitors this session.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('bybike:intro'))d.dataset.intro='seen'}catch(e){}})();`;

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <html
      lang={lang}
      dir={dirOf(lang)}
      suppressHydrationWarning
      className={`${bricolage.variable} ${readex.variable} ${lilita.variable} ${lalezar.variable} ${cormorant.variable} ${amiri.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-dvh">
        <LocaleProvider locale={lang} dict={dict}>
          <SmoothScroll />
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
