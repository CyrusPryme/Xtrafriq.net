import React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Syne } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "@/components/auth-provider"
import { GoogleAnalytics } from "@/components/google-analytics"
import { ThemeProvider } from "@/components/theme-provider"
import { JsonLd } from "@/components/json-ld"
import { getGoogleAnalyticsId } from "@/lib/analytics"
import { founderJsonLd, organizationJsonLd, websiteJsonLd } from "@/lib/json-ld"
import { founder } from "@/lib/credentials"
import { defaultDescription, defaultTitle, siteName, siteUrl, socialImage } from "@/lib/site"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", weight: ["500", "600", "700", "800"] })

const ogImage = socialImage()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  applicationName: siteName,
  authors: [
    { name: founder.nameWithCredential, url: siteUrl },
    { name: siteName, url: siteUrl },
  ],
  creator: founder.nameWithCredential,
  publisher: siteName,
  category: "technology",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: siteUrl,
    siteName,
    images: [ogImage],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const googleAnalyticsId = getGoogleAnalyticsId()

  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${syne.variable}`} suppressHydrationWarning>
      <body className={`${geist.className} antialiased`}>
        <JsonLd id="ld-org" data={organizationJsonLd()} />
        <JsonLd id="ld-founder" data={founderJsonLd()} />
        <JsonLd id="ld-website" data={websiteJsonLd()} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AuthProvider>
            <div id="content">{children}</div>
          </AuthProvider>
        </ThemeProvider>
        <Analytics />
        {googleAnalyticsId ? <GoogleAnalytics gaId={googleAnalyticsId} /> : null}
      </body>
    </html>
  )
}
