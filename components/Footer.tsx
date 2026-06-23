'use client'

import Link from 'next/link'
import { Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-lux-black text-white/60">
      {/* Top gold line */}
      <div className="h-px bg-gradient-to-r from-transparent via-lux-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="block mb-6">
              <span className="font-serif text-2xl tracking-[0.25em] text-white font-semibold">LUX SCENT</span>
            </Link>
            <p className="text-sm leading-relaxed text-white/50 mb-6">
              Luxury candles hand-poured with 100% natural wax. Crafted for those who believe home is a sanctuary.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Instagram" className="hover:text-lux-gold transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" aria-label="Facebook" className="hover:text-lux-gold transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white text-xs tracking-[0.2em] uppercase font-semibold mb-6">Shop</h4>
            <ul className="space-y-3">
              {[
                { href: '/shop', label: 'All Products' },
                { href: '/collections', label: 'Collections' },
                { href: '/shop?category=candle', label: 'Candles' },
                { href: '/shop?category=diffuser', label: 'Diffusers' },
                { href: '/shop?category=set', label: 'Gift Sets' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-lux-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white text-xs tracking-[0.2em] uppercase font-semibold mb-6">Company</h4>
            <ul className="space-y-3">
              {[
                { href: '/about', label: 'Our Story' },
                { href: '/about#craft', label: 'Our Craft' },
                { href: '/contact', label: 'Contact Us' },
                { href: '/faq', label: 'FAQ' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-lux-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white text-xs tracking-[0.2em] uppercase font-semibold mb-6">
              Join the Inner Circle
            </h4>
            <p className="text-sm text-white/50 mb-4 leading-relaxed">
              Be first to discover new collections and exclusive offers.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="bg-white/5 border border-white/10 text-white placeholder:text-white/30 text-sm px-4 py-3 focus:outline-none focus:border-lux-gold/60 transition-colors"
              />
              <button
                type="submit"
                className="bg-lux-gold text-lux-black text-xs tracking-[0.15em] uppercase font-semibold py-3 hover:bg-lux-gold-light transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} LUX SCENT. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Shipping Policy'].map((item) => (
              <Link key={item} href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
