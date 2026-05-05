import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { extractRouterConfig } from "uploadthing/server";
import { ourFileRouter } from "./api/uploadthing/core";
import { siteConfig } from "./lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.name} | UK Business Consultancy`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "UK business consultancy",
    "tender support",
    "start a business UK",
    "business certificates UK",
    "policy drafting",
    "public sector contracts",
    "Vangard Strategies",
    "business setup",
    "ISO accreditation support",
    "company compliance services",
    "business development UK"
  ],
  alternates: {
    canonical: siteConfig.domain,
  },
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: `${siteConfig.name} | Business Consultancy & Tender Support UK`,
    description: siteConfig.description,
    url: siteConfig.domain,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.domain}/logo_v.png`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - UK Business Consultancy`,
      }
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Business Consultancy & Tender Support UK`,
    description: siteConfig.description,
    images: [`${siteConfig.domain}/logo_v.png`],
  },
  category: "business",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />

        {/* Structured Data for Google Rich Results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: siteConfig.name,
              url: siteConfig.domain,
              logo: `${siteConfig.domain}/logo_v.png`,
              description: siteConfig.description,
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: siteConfig.phoneHref,
                  contactType: "customer support",
                  email: siteConfig.email,
                  areaServed: "GB",
                  availableLanguage: ["English"],
                },
              ],
              sameAs: [siteConfig.linkedIn],
            }),
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <NextSSRPlugin routerConfig={extractRouterConfig(ourFileRouter)} />
        {children}
      </body>
    </html>
  );
}
