import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CartDrawer from '@/components/CartDrawer'

export const metadata: Metadata = {
  title: 'LUX SCENT — Luxury Candles & Home Fragrance',
  description:
    'Discover LUX SCENT — a luxury candle and home fragrance brand. Hand-poured with 100% natural wax, each candle is crafted to transform your space into a sanctuary of scent.',
  keywords: 'luxury candles, natural wax candles, home fragrance, scented candles, LUX SCENT',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-lux-cream">
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
