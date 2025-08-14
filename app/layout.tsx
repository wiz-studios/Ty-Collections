import type React from "react"
import type { Metadata } from "next"
<<<<<<< HEAD
import { Playfair_Display, Lato } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
=======
import { Playfair_Display, Lato } from 'next/font/google'
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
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
<<<<<<< HEAD
    generator: 'v0.app'
=======
    generator: 'v0.dev'
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
<<<<<<< HEAD
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${lato.variable} font-lato antialiased min-h-screen particle-bg`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
=======
    <html lang="en">
      <body className={`${playfair.variable} ${lato.variable} font-lato antialiased bg-gradient-to-br from-soft-cream via-white to-soft-cream min-h-screen`}>
        <div className="floral-pattern fixed inset-0 opacity-30 pointer-events-none" />
        {children}
>>>>>>> 422589b4779a13b15ea84c0d5b65e5563f3adfb0
      </body>
    </html>
  )
}
