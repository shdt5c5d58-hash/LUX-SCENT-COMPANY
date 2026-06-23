'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useCart } from '@/context/CartContext'

export default function Navbar() {
  const { cartCount, dispatch } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { href: '/shop', label: 'Shop' },
    { href: '/collections', label: 'Collections' },
    { href: '/about', label: 'Our Story' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-lux-cream/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Mobile menu toggle */}
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden text-lux-charcoal hover:text-lux-gold"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            {/* Desktop nav left */}
            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.slice(0, 2).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs tracking-[0.2em] uppercase font-medium text-lux-text hover:text-lux-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Logo — centered */}
            <Link href="/" className="absolute left-1/2 -translate-x-1/2">
              <span className="font-serif text-2xl tracking-[0.25em] text-lux-charcoal font-semibold">
                LUX SCENT
              </span>
            </Link>

            {/* Desktop nav right */}
            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.slice(2).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs tracking-[0.2em] uppercase font-medium text-lux-text hover:text-lux-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Cart icon */}
            <button
              onClick={() => dispatch({ type: 'TOGGLE_CART' })}
              className="flex items-center gap-2 text-lux-charcoal hover:text-lux-gold transition-colors relative"
              aria-label="Open cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-lux-gold text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Gold accent line */}
        <div className="h-px bg-gradient-to-r from-transparent via-lux-gold/30 to-transparent" />
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-lux-black flex flex-col">
          <div className="flex items-center justify-between px-6 h-20 border-b border-white/10">
            <Link href="/" onClick={() => setMenuOpen(false)} className="font-serif text-xl tracking-[0.25em] text-white">
              LUX SCENT
            </Link>
            <button onClick={() => setMenuOpen(false)} className="text-white/60 hover:text-white">
              <X size={22} />
            </button>
          </div>
          <nav className="flex flex-col gap-1 p-6 mt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-4 text-white font-serif text-2xl border-b border-white/10 hover:text-lux-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto p-6">
            <p className="text-white/30 text-xs tracking-widest uppercase">Luxury Home Fragrance</p>
          </div>
        </div>
      )}
    </>
  )
}
