import type { Metadata } from "next"
import { Figtree, Marcellus } from "next/font/google"
import { BRAND_NAME } from "@/lib/contact"
import "./globals.css"

const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
})

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
})

export const metadata: Metadata = {
  title: `${BRAND_NAME} | Airport pickup and private tours`,
  description:
    "Fixed airport fares, private-driver tours and wedding cars in Bali. Book and pay on WhatsApp or WeChat.",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${marcellus.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  )
}
