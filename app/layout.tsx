import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";
import "./daily.css";
import { WaFloatingButton } from "@/components/WaFloatingButton";
import Script from "next/script";
import Providers from "./providers";
import ErrorBoundary from "@/components/ErrorBoundary";

const plusJakartaSans = localFont({
  src: "./fonts/GeistVF.woff", weight:"100 900",
  variable: "--font-display",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/GeistVF.woff", weight:"100 900",
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DietCare - Konsultasi Gizi & Diet Online Profesional",
  description: "Transformasi kesehatan Anda bersama ahli gizi. Program Body Goals, Body for Baby, dan Clinicare dengan panduan nutrisi berbasis sains.",
  keywords: ["konsultasi gizi", "diet online", "ahli gizi", "body goals", "diet sehat", "nutrisi ibu hamil", "diet diabetes"],
  authors: [{ name: "DietCare Team" }],
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "DietCare - Konsultasi Gizi & Diet Online Profesional",
    description: "Transformasi kesehatan Anda bersama ahli gizi. Program Body Goals, Body for Baby, dan Clinicare.",
    url: "https://dietcaree-king.vercel.app",
    siteName: "DietCare",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DietCare - Konsultasi Gizi & Diet Online Profesional",
    description: "Transformasi kesehatan Anda bersama ahli gizi.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "name": "DietCare",
    "alternateName": "DietCare",
    "url": "https://dietcaree-king.vercel.app",
    "logo": "https://dietcaree-king.vercel.app/favicon.ico",
    "description": "Platform konsultasi gizi dan diet online profesional bersama ahli gizi. Kami menyediakan program Body Goals, Body for Baby, dan Clinicare.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Ciwidey",
      "addressLocality": "Kabupaten Bandung",
      "addressRegion": "Jawa Barat",
      "addressCountry": "ID"
    },
    "telephone": "+6285798137527",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "08:00",
        "closes": "17:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "12:00"
      }
    ],
    "medicalSpecialty": "Nutrition",
    "priceRange": "$$"
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": "https://dietcaree-king.vercel.app",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://dietcaree-king.vercel.app/blog?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <html lang="id" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${plusJakartaSans.variable} font-body antialiased min-h-screen`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema]) }}
        />
        <ErrorBoundary>
          <Providers>
            {children}
            <WaFloatingButton />
          </Providers>
        </ErrorBoundary>
        <Script
          src="https://app.sandbox.midtrans.com/snap/snap.js"
          data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
          strategy="lazyOnload"
        />
        <Script
          src="https://meet.jit.si/external_api.js"
          strategy="lazyOnload"
        />
      <Script src="/depth.js" strategy="afterInteractive" /></body>
    </html>
  );
}
