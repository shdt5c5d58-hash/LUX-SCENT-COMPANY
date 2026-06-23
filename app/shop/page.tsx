'use client'

import { useState, useMemo } from 'react'
import { products, Product } from '@/lib/products'
import ProductCard from '@/components/ProductCard'
import { SlidersHorizontal, X } from 'lucide-react'

const CATEGORIES = [
  { value: 'all', label: 'All Products' },
  { value: 'candle', label: 'Candles' },
  { value: 'diffuser', label: 'Diffusers' },
  { value: 'set', label: 'Gift Sets' },
]

const COLLECTIONS = ['All', 'Signature', 'Nocturne', 'Elements', 'Home', 'Gift Sets']

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A–Z' },
]

export default function ShopPage() {
  const [category, setCategory] = useState('all')
  const [collection, setCollection] = useState('All')
  const [sort, setSort] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filtered = useMemo(() => {
    let list = [...products]
    if (category !== 'all') list = list.filter((p) => p.category === category)
    if (collection !== 'All') list = list.filter((p) => p.collection === collection)
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
    else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    return list
  }, [category, collection, sort])

  return (
    <>
      {/* Page header */}
      <div className="bg-lux-black pt-36 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-lux-gold text-xs tracking-[0.3em] uppercase font-medium mb-4">LUX SCENT</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">The Collection</h1>
          <div className="h-px bg-gradient-to-r from-lux-gold/40 to-transparent mt-8 max-w-xs" />
        </div>
      </div>

      {/* Category pills */}
      <div className="sticky top-20 z-30 bg-lux-cream/95 backdrop-blur-md border-b border-lux-warm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 py-4 overflow-x-auto">
            <div className="flex gap-2 flex-shrink-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(cat.value)}
                  className={`whitespace-nowrap text-xs tracking-[0.15em] uppercase font-medium px-5 py-2 transition-all ${
                    category === cat.value
                      ? 'bg-lux-charcoal text-white'
                      : 'border border-lux-warm text-lux-muted hover:border-lux-charcoal hover:text-lux-charcoal'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="text-xs tracking-widest uppercase bg-transparent border border-lux-warm text-lux-muted px-3 py-2 focus:outline-none focus:border-lux-charcoal cursor-pointer"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>

              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="flex items-center gap-2 text-xs tracking-widest uppercase text-lux-muted border border-lux-warm px-3 py-2 hover:border-lux-charcoal hover:text-lux-charcoal transition-colors"
              >
                <SlidersHorizontal size={13} />
                Filter
              </button>
            </div>
          </div>

          {/* Expanded filters */}
          {filtersOpen && (
            <div className="pb-4 border-t border-lux-warm pt-4">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xs text-lux-muted uppercase tracking-widest">Collection:</span>
                {COLLECTIONS.map((col) => (
                  <button
                    key={col}
                    onClick={() => setCollection(col)}
                    className={`text-xs tracking-widest uppercase px-4 py-1.5 transition-all ${
                      collection === col
                        ? 'bg-lux-charcoal text-white'
                        : 'border border-lux-warm text-lux-muted hover:border-lux-charcoal'
                    }`}
                  >
                    {col}
                  </button>
                ))}
                {collection !== 'All' && (
                  <button
                    onClick={() => setCollection('All')}
                    className="flex items-center gap-1 text-xs text-lux-gold hover:text-lux-gold-dark transition-colors"
                  >
                    <X size={12} /> Clear
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Products grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <p className="text-xs text-lux-muted tracking-widest uppercase mb-10">
          {filtered.length} {filtered.length === 1 ? 'Product' : 'Products'}
        </p>

        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-serif text-2xl text-lux-charcoal mb-4">No products found</p>
            <p className="text-lux-muted text-sm mb-8">Try adjusting your filters.</p>
            <button
              onClick={() => { setCategory('all'); setCollection('All') }}
              className="text-xs tracking-[0.15em] uppercase text-lux-gold border border-lux-gold px-6 py-3 hover:bg-lux-gold hover:text-lux-black transition-all"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
