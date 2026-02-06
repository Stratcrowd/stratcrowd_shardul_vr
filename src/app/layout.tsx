import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { StructuredData } from "@/components/shared/structured-data"
import { WhatsAppFloat } from "@/components/shared/whatsapp-float"
import { Analytics } from "@/components/shared/analytics"
import { MetaPixel } from "@/components/shared/analytics"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "StratCrowd - Digital Marketing Agency in Pune",
  description: "Scale your business with strategic digital marketing. Meta Ads, Google Ads, SEO, Social Media Marketing, and more. Pune's #1 digital marketing agency delivering 10x ROAS.",
  keywords: ["digital marketing agency", "Pune", "Meta Ads", "Google Ads", "SEO", "social media marketing", "performance marketing", "StratCrowd"],
  authors: [{ name: "StratCrowd" }],
  creator: "StratCrowd",
  publisher: "StratCrowd",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://stratcrowd.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://stratcrowd.com",
    title: "StratCrowd - Digital Marketing Agency in Pune",
    description: "Scale your business with strategic digital marketing. Meta Ads, Google Ads, SEO, Social Media Marketing, and more.",
    siteName: "StratCrowd",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "StratCrowd - Digital Marketing Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "StratCrowd - Digital Marketing Agency in Pune",
    description: "Scale your business with strategic digital marketing.",
    images: ["/og-image.jpg"],
    creator: "@stratcrowd",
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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <StructuredData />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Analytics />
        <MetaPixel />
        <Navbar />
        {children}
        <WhatsAppFloat />
        <Footer />
      </body>
    </html>
  )
}
