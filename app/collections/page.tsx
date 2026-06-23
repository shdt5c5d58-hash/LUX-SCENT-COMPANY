'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { products } from '@/lib/products'
import ProductCard from '@/components/ProductCard'

const collections = [
  {
    id: 'signature',
    name: 'Signature',
    tagline: 'Where it all began.',
    description:
      'The Signature Collection is the heart of LUX SCENT — timeless fragrances that defined our aesthetic from the very first pour. Warm, complex, and enduring, each scent in this collection is an expression of refined luxury that transcends trend or season.',
    gradient: 'from-[#1C1408] to-[#3A2A10]',
  },
  {
    id: 'nocturne',
    name: 'Nocturne',
    tagline: 'For those who come alive after dark.',
    description:
      'Deep, sensual, and mysterious — the Nocturne Collection is designed for the hours after sundown. These are the scents of hushed rooms, candlelit evenings, and moments that linger long in the memory.',
    gradient: 'from-[#0D0A1C] to-[#1C1830]',
  },
  {
    id: 'elements',
    name: 'Elements',
    tagline: 'Drawn from the natural world.',
    description:
      'The Elements Collection takes its inspiration from the great forces of nature — ocean air, ancient forests, crisp mountain mornings, and the warmth of sun-soaked earth. Clean, vital, and beautifully grounded.',
    gradient: 'from-[#0A1A0A] to-[#182818]',
  },
]

export default function CollectionsPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-lux-black pt-36 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-lux-gold text-xs tracking-[0.3em] uppercase font-medium mb-4">LUX SCENT</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">Collections</h1>
          <p className="text-white/50 text-base leading-relaxed max-w-lg mt-6">
            Each LUX SCENT collection is a curated world of fragrance — a distinct mood, a particular sensibility.
          </p>
          <div className="h-px bg-gradient-to-r from-lux-gold/40 to-transparent mt-8 max-w-xs" />
        </div>
      </div>

      {/* Collections */}
      {collections.map((col, i) => {
        const colProducts = products.filter((p) => p.collection === col.name)
        return (
          <section
            key={col.id}
            id={col.id}
            className={`py-24 ${i % 2 === 0 ? 'bg-lux-cream' : 'bg-lux-ivory'}`}
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              {/* Collection header */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 items-end">
                <div
                  className={`bg-gradient-to-br ${col.gradient} aspect-video lg:aspect-[4/3] flex items-end p-8`}
                >
                  <div>
                    <p className="text-lux-gold text-[10px] tracking-[0.3em] uppercase font-medium mb-2">Collection</p>
                    <h2 className="font-serif text-5xl text-white">{col.name}</h2>
                  </div>
                </div>
                <div className="flex flex-col justify-end">
                  <p className="font-serif text-xl text-lux-gold italic mb-4">{col.tagline}</p>
                  <p className="text-lux-text leading-relaxed mb-8">{col.description}</p>
                  <Link
                    href={`/shop?collection=${col.name}`}
                    className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase font-semibold text-lux-charcoal border-b border-lux-charcoal/30 pb-1 hover:text-lux-gold hover:border-lux-gold transition-all self-start"
                  >
                    Shop {col.name} <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Products */}
              {colProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {colProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <p className="text-lux-muted text-sm italic">Coming soon.</p>
              )}
            </div>
          </section>
        )
      })}

      {/* Gift sets */}
      <section className="py-24 bg-lux-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-lux-gold text-xs tracking-[0.3em] uppercase font-medium mb-4">Gift Sets</p>
          <h2 className="font-serif text-4xl text-white mb-6">Curated for Giving</h2>
          <p className="text-white/50 max-w-lg mx-auto mb-10 leading-relaxed">
            Our gift sets bring together our most beloved scents in beautiful presentation boxes — perfect for those who deserve the extraordinary.
          </p>
          <Link
            href="/shop?category=set"
            className="inline-flex items-center gap-3 bg-lux-gold text-lux-black text-xs tracking-[0.2em] uppercase font-semibold px-10 py-4 hover:bg-lux-gold-light transition-colors"
          >
            Explore Gift Sets <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  )
}
