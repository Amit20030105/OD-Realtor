import type { Metadata } from "next";
import "./globals.css";
import { PageLoader } from "@/components/common/PageLoader";

export const metadata: Metadata = {
  metadataBase: new URL("https://odrealtor.com"),
  title: {
    default: "OD Realtor & OD Realtors — Buy, Sell & Discover Verified Properties in Odisha",
    template: "%s | OD Realtor Group"
  },
  description:
    "Odisha's premier real estate group featuring OD Realtor (handpicked verified developer inventory) and OD Realtors (open community property marketplace). Discover 1BHK, 2BHK, 3BHK flats, luxury villas, commercial plots, and RERA approved projects across Bhubaneswar, Cuttack, Puri, and all Odisha.",
  keywords: [
    "property in bhubaneswar",
    "property in odisha",
    "buy flat in bhubaneswar",
    "2bhk flats in patia bhubaneswar",
    "3bhk luxury apartments bhubaneswar",
    "villas for sale in bhubaneswar",
    "residential plots in cuttack",
    "rera approved projects odisha",
    "real estate agents bhubaneswar",
    "sell property in odisha",
    "od realtor",
    "od realtors",
    "odrealtor.com",
    "commercial property for sale bhubaneswar",
    "real estate marketplace india",
    "property in puri odisha",
    "flats near infocity bhubaneswar",
    "zero brokerage property bhubaneswar"
  ],
  authors: [{ name: "OD Realtor Group" }],
  creator: "OD Realtor Group",
  publisher: "OD Realtor Group",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "OD Realtor & OD Realtors — Odisha's Premier Real Estate Network",
    description: "Explore handpicked verified properties and open marketplace listings with video walkthroughs across Odisha.",
    url: "https://odrealtor.com",
    siteName: "OD Realtor Group",
    images: [
      {
        url: "/realtor.png",
        width: 1200,
        height: 630,
        alt: "OD Realtor Group",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OD Realtor & OD Realtors — Buy & Sell Property in Odisha",
    description: "Discover verified real estate listings with direct video tours in Bhubaneswar, Cuttack & Puri.",
    images: ["/realtor.png"],
  },
  alternates: {
    canonical: "https://odrealtor.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "OD Realtor Group",
  "alternateName": ["OD Realtor", "OD Realtors"],
  "url": "https://odrealtor.com",
  "logo": "https://odrealtor.com/realtor.png",
  "image": "https://odrealtor.com/realtor.png",
  "description": "Premium real estate developer inventory and verified community property marketplace in Odisha, India.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Plot 142/A, Infocity Avenue, Patia",
    "addressLocality": "Bhubaneswar",
    "addressRegion": "Odisha",
    "postalCode": "751024",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "20.3548",
    "longitude": "85.8197"
  },
  "telephone": "+91-9437012345",
  "priceRange": "₹₹₹",
  "areaServed": [
    { "@type": "City", "name": "Bhubaneswar" },
    { "@type": "City", "name": "Cuttack" },
    { "@type": "City", "name": "Puri" },
    { "@type": "AdministrativeArea", "name": "Odisha" },
    { "@type": "Country", "name": "India" }
  ],
  "sameAs": [
    "https://instagram.com/odrealtor",
    "https://facebook.com/odrealtor",
    "https://youtube.com/@odrealtor"
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full antialiased bg-white text-[#0D331A]" suppressHydrationWarning>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
