import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Lato } from 'next/font/google'
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const lato = Lato({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Ty Collections - Elegant Bubble Dresses in Nairobi",
  description:
    "Discover stylish, affordable bubble dresses delivered to your doorstep in Nairobi. Handpicked collection with WhatsApp ordering and M-Pesa payment on delivery.",
  keywords: "bubble dresses, fashion, Nairobi, Kenya, women clothing, affordable dresses, online boutique",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lato.variable} font-lato antialiased bg-gradient-to-br from-soft-cream via-white to-soft-cream min-h-screen`}>
        <div className="floral-pattern fixed inset-0 opacity-30 pointer-events-none" />
        {children}
      </body>
    </html>
  )
}
