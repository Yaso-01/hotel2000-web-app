import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from "next/script";

export const metadata: Metadata = {
  title: {
    default: "Hotel 2000 Monsano | Hotel vicino Jesi – Camere e Ristorante",
    template: "%s | Hotel 2000 Monsano",
  },
  description:
    "Hotel 2000 a Monsano (AN), a pochi minuti da Jesi. Camere confortevoli, ristorante con cucina marchigiana, Wi-Fi e parcheggio gratuiti. Prenota direttamente.",
  keywords: [
    "hotel Monsano",
    "hotel Jesi",
    "hotel Marche",
    "hotel business Ancona",
    "hotel vicino Ancona Nord",
    "hotel zona industriale Jesi",
  ],
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hotel2000monsano.it",
    siteName: "Hotel 2000 Monsano",
    title: "Hotel 2000 Monsano | Hotel vicino Jesi – Camere e Ristorante",
    description:
      "Hotel 2000 a Monsano (AN), a pochi minuti da Jesi. Camere confortevoli, ristorante con cucina marchigiana, Wi-Fi e parcheggio gratuiti.",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_xXaZRuGFh6E98a7oKuHWU0wmoV03NAgNGG2XYXsWezPRuUtSB03XyiKKiAFkWUpys9dStXVcnExPxBOkj-ZHFXZNx3g2rlDltWQ_yCRRK1H3jxytM15CxEHLHksuhzxaYd8Q2ZhtPwvHOFQx0rpxZ5rJYYmm0TxR9P2AHG1Kv3I-5ul8sUCIDXZBdiR178J5CL_SLEVYDVkbymLL-Lvl5jAzTzuCEMFu-G00xbjoP_UDwYGIfBP_RwsaWSzDYAjtoW9bQ3Qpw8U",
        width: 1200,
        height: 630,
        alt: "Hotel 2000 Monsano",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel 2000 Monsano | Hotel vicino Jesi",
    description:
      "Hotel 2000 a Monsano (AN). Camere confortevoli, ristorante, Wi-Fi e parcheggio gratuiti.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Hotel 2000",
  description:
    "Hotel a Monsano (AN) con camere confortevoli, ristorante con cucina marchigiana e pizzeria, Wi-Fi e parcheggio gratuiti.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via del Commercio",
    addressLocality: "Monsano",
    addressRegion: "AN",
    postalCode: "60030",
    addressCountry: "IT",
  },
  telephone: "+39 0731 000000",
  email: "info@hotel2000.it",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hotel2000monsano.it",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Wi-Fi gratuito", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parcheggio gratuito", value: true },
    { "@type": "LocationFeatureSpecification", name: "Ristorante", value: true },
    { "@type": "LocationFeatureSpecification", name: "Aria condizionata", value: true },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🏨</text></svg>" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-on-surface antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
