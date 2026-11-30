import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { PageLoader } from "@/components/common/PageLoader";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-plus-jakarta-sans",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://odrealtor.com"),
  title: {
    default: "OD Realtor & OD Realtors | Best Real Estate Agency & Property in Bhubaneswar, Odisha",
    template: "%s | OD Realtor Group Odisha"
  },
  description:
    "OD Realtor (odrealtor.com) is Odisha's #1 verified real estate company. Buy, sell & invest in luxury villas, brand new flats, 2BHK/3BHK apartments, duplexes, commercial land & resale properties in Bhubaneswar, Cuttack, Puri & across India. 100% RERA registered with direct owner contact and audited developer inventory.",
  keywords: [
    // Brand Variations & Direct Lookups
    "od realtor",
    "od realtors",
    "odrealtor",
    "odrealtors",
    "odrealtor.com",
    "od realtors bhubaneswar",
    "od realtor group",
    
    // Core Bhubaneswar & Odisha Keywords (High Intent)
    "property in bhubaneswar",
    "property in odisha",
    "real estate in bhubaneswar",
    "real estate agents in bhubaneswar",
    "best real estate company in bhubaneswar",
    "top real estate broker odisha",
    "real estate developers bhubaneswar",
    "real estate marketplace india",
    
    // Flats & Apartments (1BHK, 2BHK, 3BHK, 4BHK)
    "buy flat in bhubaneswar",
    "flat for sale in bhubaneswar",
    "2bhk flats in patia bhubaneswar",
    "3bhk luxury apartments bhubaneswar",
    "flats near infocity bhubaneswar",
    "flats in pahala bhubaneswar",
    "flats in sundarpada bhubaneswar",
    "ready to move flats in bhubaneswar",
    "new residential projects in bhubaneswar",
    
    // Luxury Properties, Villas & Duplexes
    "luxury villas for sale in bhubaneswar",
    "villas in bhubaneswar",
    "duplex for sale in bhubaneswar",
    "brand new duplex in bhubaneswar",
    "gated community villas odisha",
    "luxury property in odisha",
    "independent house for sale in bhubaneswar",
    
    // Land, Plots & Commercial Real Estate
    "residential plots in bhubaneswar",
    "plots for sale in cuttack",
    "commercial land in bhubaneswar",
    "commercial property for sale bhubaneswar",
    "plots in puri highway odisha",
    "rera approved plots bhubaneswar",
    
    // Resale & Direct Owner / Zero Brokerage
    "resale property in bhubaneswar",
    "resale flats in bhubaneswar",
    "resale duplex in bhubaneswar",
    "zero brokerage property in bhubaneswar",
    "buy property directly from owner bhubaneswar",
    "sell property in odisha online",
    
    // Cities & Regional Hubs in Odisha
    "property in cuttack",
    "property in puri odisha",
    "real estate in rourkela",
    "property in sambalpur",
    "property in berhampur",
    
    // RERA & Trust Signals
    "orera approved projects in bhubaneswar",
    "rera registered developers odisha",
    "verified property portal odisha"
  ],
  authors: [{ name: "OD Realtor Group" }],
  creator: "OD Realtor Group",
  publisher: "OD Realtor Group",
  category: "Real Estate",
  classification: "Real Estate Agency, Property Marketplace, Real Estate Development",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "OD Realtor & OD Realtors | Verified Properties & Luxury Real Estate in Odisha",
    description: "Explore 100% RERA verified flats, luxury villas, duplexes, plots, and resale properties across Bhubaneswar, Cuttack & Puri with direct video walkthroughs.",
    url: "https://odrealtor.com",
    siteName: "OD Realtor Group",
    images: [
      {
        url: "https://odrealtor.com/realtor.png",
        width: 1200,
        height: 630,
        alt: "OD Realtor & OD Realtors - Buy, Sell & Discover Properties in Odisha",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OD Realtor & OD Realtors — Real Estate Portal Odisha",
    description: "Buy & Sell verified flats, luxury villas, duplexes and plots across Bhubaneswar, Cuttack & Puri with zero fake listings.",
    images: ["https://odrealtor.com/realtor.png"],
    site: "@odrealtor",
    creator: "@odrealtor",
  },
  alternates: {
    canonical: "https://odrealtor.com",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://odrealtor.com/#website",
      "url": "https://odrealtor.com",
      "name": "OD Realtor",
      "alternateName": ["OD Realtors", "OD Realtor Group", "odrealtor.com"],
      "description": "Odisha's premier verified real estate network for luxury homes, flats, villas, plots and commercial properties.",
      "publisher": {
        "@id": "https://odrealtor.com/#organization"
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://odrealtor.com/properties?search={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      },
      "inLanguage": "en-IN"
    },
    {
      "@type": ["RealEstateAgent", "Organization"],
      "@id": "https://odrealtor.com/#organization",
      "name": "OD Realtor Group",
      "alternateName": ["OD Realtor", "OD Realtors"],
      "url": "https://odrealtor.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://odrealtor.com/realtor.png",
        "caption": "OD Realtor Logo"
      },
      "image": "https://odrealtor.com/realtor.png",
      "description": "Top real estate company and property marketplace in Odisha, specializing in RERA approved developer inventory, luxury villas, brand new apartments, and direct owner resale properties.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Plot No. 104, District Centre, Chandrasekharpur",
        "addressLocality": "Bhubaneswar",
        "addressRegion": "Odisha",
        "postalCode": "751016",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "20.3248",
        "longitude": "85.8189"
      },
      "telephone": "+91-9337413533",
      "email": "contact@odrealtor.com",
      "priceRange": "₹₹ - ₹₹₹₹",
      "areaServed": [
        { "@type": "City", "name": "Bhubaneswar" },
        { "@type": "City", "name": "Cuttack" },
        { "@type": "City", "name": "Puri" },
        { "@type": "City", "name": "Rourkela" },
        { "@type": "City", "name": "Sambalpur" },
        { "@type": "AdministrativeArea", "name": "Odisha" },
        { "@type": "Country", "name": "India" }
      ],
      "knowsAbout": [
        "Real Estate Development",
        "Property Management",
        "Flats for Sale in Bhubaneswar",
        "Luxury Villas Odisha",
        "Commercial Land Investment",
        "ORERA Verification",
        "Resale Real Estate Marketplace"
      ],
      "sameAs": [
        "https://instagram.com/odrealtor",
        "https://facebook.com/odrealtor",
        "https://youtube.com/@odrealtor"
      ]
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`h-full ${plusJakartaSans.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" as="image" href="/realtor.png" type="image/png" />
        <link rel="preload" as="image" href="/realtors.png" type="image/png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full antialiased bg-white text-[#0D331A]" suppressHydrationWarning>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
