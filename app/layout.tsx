import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CutCrew Barber Shop | Premium Grooming Services in Ottawa",
  description:
    "Experience premium grooming services at CutCrew Barber Shop in Ottawa. Professional haircuts, beard trims, face shaves, and styling services. Book your appointment today!",
  keywords:
    "barbershop, haircut, beard trim, shave, grooming, Ottawa, CutCrew, barber, men's haircut, styling, professional",
  authors: [{ name: "CutCrew Barber Shop" }],
  creator: "CutCrew Barber Shop",
  publisher: "CutCrew Barber Shop",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://cutcrewbarbershop.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CutCrew Barber Shop | Premium Grooming Services in Ottawa",
    description:
      "Experience premium grooming services at CutCrew Barber Shop in Ottawa. Professional haircuts, beard trims, face shaves, and styling services.",
    url: "https://cutcrewbarbershop.com",
    siteName: "CutCrew Barber Shop",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "CutCrew Barber Shop Logo",
      },
    ],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CutCrew Barber Shop | Premium Grooming Services in Ottawa",
    description:
      "Experience premium grooming services at CutCrew Barber Shop in Ottawa. Professional haircuts, beard trims, face shaves, and styling services.",
    images: ["/logo.png"],
  },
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
  verification: {
    google: "your-google-verification-code",
  },
  category: "business",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" sizes="any" />
        <link rel="icon" href="/logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <meta name="theme-color" content="#000000" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="msapplication-TileImage" content="/logo.png" />

        {/* Business Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HairSalon",
              name: "CutCrew Barber Shop",
              image: "/logo.png",
              description:
                "Premium grooming services including haircuts, beard trims, face shaves, and styling services in Ottawa.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "2-350 Viewmount Dr",
                addressLocality: "Ottawa",
                addressRegion: "ON",
                addressCountry: "CA",
              },
              telephone: "+1-613-986-2350",
              email: "manijadaulia0017@gmail.com",
              url: "https://cutcrewbarbershop.com",
              openingHours: ["Mo-Su 09:00-20:00"],
              priceRange: "$10-$35",
              paymentAccepted: "Cash, Credit Card, Apple Pay, Google Pay",
              currenciesAccepted: "CAD",
              serviceArea: {
                "@type": "City",
                name: "Ottawa",
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Barber Services",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Cut and Design",
                      description: "Complete styling and design consultation",
                    },
                    price: "35",
                    priceCurrency: "CAD",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Hair Cut",
                      description: "Professional haircut with wash and style",
                    },
                    price: "25",
                    priceCurrency: "CAD",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Boys Haircut",
                      description: "Specialized cuts for young gentlemen",
                    },
                    price: "20",
                    priceCurrency: "CAD",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Face Shave",
                      description: "Traditional hot towel shave experience",
                    },
                    price: "20",
                    priceCurrency: "CAD",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Beard Trim",
                      description: "Precision beard shaping and styling",
                    },
                    price: "15",
                    priceCurrency: "CAD",
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Mustache Trim",
                      description: "Detailed mustache grooming",
                    },
                    price: "10",
                    priceCurrency: "CAD",
                  },
                ],
              },
            }),
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
