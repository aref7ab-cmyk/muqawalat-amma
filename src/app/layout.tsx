import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-cairo",
});

const BASE_URL = "https://fekr-alkhaleej.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "فخر الخليج | مظلات وسواتر وهناجر في الدمام",
    template: "%s | فخر الخليج للمقاولات العامة",
  },
  description: "تركيب مظلات وسواتر وهناجر ومستودعات في الدمام والخبر والقطيف والجبيل - احترافية في التنفيذ، دقة في التفاصيل، وأسعار منافسة.",
  keywords: "مظلات الدمام, سواتر الدمام, مظلات سيارات الدمام, مظلات حدائق الدمام, سواتر حديد الدمام, هناجر الدمام, برجولات الدمام, هياكل حديدية الدمام, مقاول مظلات الدمام, مظلات الخبر, سواتر الخبر, هناجر المنطقة الشرقية",
  authors: [{ name: "فخر الخليج للمقاولات العامة" }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "فخر الخليج | مظلات وسواتر وهناجر في الدمام",
    description: "تركيب مظلات وسواتر وهناجر ومستودعات في الدمام والخبر والقطيف والجبيل. شركة متخصصة في الهياكل الحديدية والبرجولات والترميم.",
    url: BASE_URL,
    type: "website",
    locale: "ar_SA",
    siteName: "فخر الخليج للمقاولات العامة",
  },
  twitter: {
    card: "summary_large_image",
    title: "فخر الخليج | مظلات وسواتر وهناجر في الدمام",
    description: "تركيب مظلات وسواتر وهناجر في الدمام والخبر - فخر الخليج للمقاولات العامة 0552219925.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "فخر الخليج للمقاولات العامة",
  "url": BASE_URL,
  "telephone": "+966552219925",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "الدمام",
    "addressRegion": "المنطقة الشرقية",
    "addressCountry": "SA",
  },
  "areaServed": [
    { "@type": "City", "name": "الدمام" },
    { "@type": "City", "name": "الخبر" },
    { "@type": "City", "name": "الظهران" },
    { "@type": "City", "name": "الجبيل" },
    { "@type": "City", "name": "القطيف" },
    { "@type": "City", "name": "سيهات" },
  ],
  "description": "متخصصون في تركيب المظلات والسواتر والهناجر والمستودعات والبرجولات والهياكل الحديدية والترميم والصيانة الشاملة في الدمام والمنطقة الشرقية",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "خدمات فخر الخليج للمقاولات",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "مظلات الدمام", "url": `${BASE_URL}/khadamat/mazallat-aldammam` } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "سواتر الدمام", "url": `${BASE_URL}/khadamat/sawatir-aldammam` } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "هناجر ومستودعات الدمام", "url": `${BASE_URL}/khadamat/hanajir-almustodaat-aldammam` } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "هياكل حديدية الدمام", "url": `${BASE_URL}/khadamat/hayakil-hadidiya-aldammam` } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "برجولات الدمام", "url": `${BASE_URL}/khadamat/barjolat-aldammam` } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "ترميم وصيانة الدمام", "url": `${BASE_URL}/khadamat/tarimeem-wasianah-aldammam` } },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.className} ${cairo.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
