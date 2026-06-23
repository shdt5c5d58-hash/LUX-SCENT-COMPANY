'use client'

import { useParams } from 'next/navigation'
import { getProductBySlug, products } from '@/lib/products'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { useState } from 'react'
import { ArrowLeft, ShoppingBag, Minus, Plus, Flame } from 'lucide-react'
import ProductCard from '@/components/ProductCard'

export default function ProductPage() {
  const params = useParams()
  const slug = params.slug as string
  const product = getProductBySlug(slug)
  const { dispatch } = useCart()

  const [selectedSizeIndex, setSelectedSizeIndex] = useState(
    product ? (product.sizes.length > 1 ? 1 : 0) : 0
  )
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-lux-cream pt-20">
        <div className="text-center">
          <p className="font-serif text-3xl text-lux-charcoal mb-4">Product not found</p>
          <Link href="/shop" className="text-lux-gold text-sm uppercase tracking-widest hover:underline">
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  const selectedSize = product.sizes[selectedSizeIndex]

  const handleAddToCart = () => {
    dispatch({
      type: 'ADD_ITEM',
      item: { product, selectedSize, quantity: qty },
    })
    setAdded(true)
    setTimeout(() => {
      setAdded(false)
      dispatch({ type: 'TOGGLE_CART' })
    }, 800)
  }

  const related = products
    .filter((p) => p.id !== product.id && (p.collection === product.collection || p.category === product.category))
    .slice(0, 4)

  const hasNotes = product.notes.top.length > 0

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-lux-ivory border-b border-lux-warm pt-24 pb-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-lux-muted tracking-widest uppercase">
            <Link href="/" className="hover:text-lux-charcoal transition-colors">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-lux-charcoal transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-lux-charcoal">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product detail */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">
          {/* Visual */}
          <div className="flex flex-col gap-4">
            <div
              className={`relative w-full aspect-square bg-gradient-to-br ${product.gradient} overflow-hidden flex items-center justify-center`}
            >
              {/* Flame */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-4 h-8 bg-lux-gold/80 rounded-full blur-md animate-pulse" />
                {/* Candle */}
                <div className="w-32 h-64 border border-white/20 bg-white/5 backdrop-blur-sm rounded-sm flex flex-col items-center justify-end pb-6 gap-2">
                  <div className="w-16 h-px bg-lux-gold/30" />
                  <p className="font-serif text-white/50 text-xs tracking-[0.15em] text-center px-2">
                    {product.name}
                  </p>
                  <p className="text-white/30 text-[9px] tracking-widest uppercase text-center">LUX SCENT</p>
                </div>
                <div className="w-36 h-3 bg-white/10 rounded-sm" />
              </div>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.new && (
                  <span className="bg-lux-gold text-lux-black text-[9px] font-semibold tracking-widest uppercase px-2 py-1">
                    New
                  </span>
                )}
                {product.bestseller && (
                  <span className="bg-white/20 backdrop-blur-sm text-white text-[9px] font-medium tracking-widest uppercase px-2 py-1 border border-white/30">
                    Bestseller
                  </span>
                )}
              </div>

              {/* Collection label */}
              <div className="absolute bottom-4 right-4">
                <span className="text-white/30 text-[9px] tracking-[0.25em] uppercase">{product.collection} Collection</span>
              </div>
            </div>

            {/* Size thumbnails row */}
            {product.sizes.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {product.sizes.map((size, i) => (
                  <button
                    key={size.label}
                    onClick={() => setSelectedSizeIndex(i)}
                    className={`aspect-square bg-gradient-to-br ${product.gradient} opacity-${selectedSizeIndex === i ? '100' : '50'} border-2 transition-all ${
                      selectedSizeIndex === i ? 'border-lux-gold' : 'border-transparent'
                    } flex items-end p-2`}
                  >
                    <span className="text-white/60 text-[9px] tracking-wider uppercase">{size.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-lux-gold text-xs tracking-[0.25em] uppercase font-medium mb-3">
              {product.collection} Collection
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-lux-charcoal leading-tight mb-2">
              {product.name}
            </h1>
            <p className="text-lux-muted text-sm mb-6 italic">{product.scent}</p>

            <p className="font-serif text-3xl text-lux-charcoal mb-8">
              £{selectedSize.price.toFixed(2)}
            </p>

            <p className="text-lux-text leading-relaxed text-sm mb-8">
              {product.longDescription}
            </p>

            {/* Size selector */}
            {product.sizes.length > 1 && (
              <div className="mb-8">
                <p className="text-xs tracking-[0.2em] uppercase font-medium text-lux-charcoal mb-3">
                  Size — <span className="text-lux-gold">{selectedSize.label} ({selectedSize.weight})</span>
                </p>
                <div className="flex gap-3">
                  {product.sizes.map((size, i) => (
                    <button
                      key={size.label}
                      onClick={() => setSelectedSizeIndex(i)}
                      className={`flex-1 py-3 text-xs tracking-[0.1em] uppercase font-medium transition-all border ${
                        selectedSizeIndex === i
                          ? 'bg-lux-charcoal text-white border-lux-charcoal'
                          : 'border-lux-warm text-lux-muted hover:border-lux-charcoal hover:text-lux-charcoal'
                      }`}
                    >
                      {size.label}
                      <span className="block text-[10px] mt-0.5 opacity-70">{size.weight}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty + Add to bag */}
            <div className="flex gap-3 mb-8">
              <div className="flex items-center border border-lux-warm">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="p-3 hover:bg-lux-ivory transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center text-sm">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="p-3 hover:bg-lux-ivory transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-3 text-xs tracking-[0.2em] uppercase font-semibold py-4 transition-all ${
                  added
                    ? 'bg-lux-gold text-lux-black'
                    : 'bg-lux-charcoal text-white hover:bg-lux-black'
                }`}
              >
                <ShoppingBag size={15} />
                {added ? 'Added!' : 'Add to Bag'}
              </button>
            </div>

            {/* Product details */}
            <div className="space-y-4 border-t border-lux-warm pt-8">
              <div className="flex justify-between text-sm">
                <span className="text-lux-muted uppercase tracking-widest text-xs">Wax</span>
                <span className="text-lux-charcoal">{product.wax}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-lux-muted uppercase tracking-widest text-xs">Burn Time</span>
                <span className="text-lux-charcoal">{product.burnTime}</span>
              </div>
              {selectedSize.weight && (
                <div className="flex justify-between text-sm">
                  <span className="text-lux-muted uppercase tracking-widest text-xs">Weight</span>
                  <span className="text-lux-charcoal">{selectedSize.weight}</span>
                </div>
              )}
            </div>

            {/* Scent notes */}
            {hasNotes && (
              <div className="mt-8 border-t border-lux-warm pt-8">
                <p className="text-xs tracking-[0.2em] uppercase font-semibold text-lux-charcoal mb-6">
                  Fragrance Pyramid
                </p>
                <div className="space-y-4">
                  {[
                    { label: 'Top Notes', notes: product.notes.top },
                    { label: 'Heart Notes', notes: product.notes.heart },
                    { label: 'Base Notes', notes: product.notes.base },
                  ].map(({ label, notes }) => (
                    <div key={label} className="flex gap-4">
                      <span className="text-[10px] tracking-widest uppercase text-lux-gold w-24 flex-shrink-0 pt-0.5">
                        {label}
                      </span>
                      <span className="text-sm text-lux-text">{notes.join(' · ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Wax badge */}
            <div className="mt-8 flex items-center gap-3 bg-lux-ivory border border-lux-warm px-5 py-4">
              <Flame size={16} className="text-lux-gold flex-shrink-0" />
              <p className="text-xs text-lux-text leading-relaxed">
                Hand-poured with <strong>100% natural coconut-soy wax</strong> for a clean, pure burn from first light to last.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div className="bg-lux-ivory py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="font-serif text-3xl text-lux-charcoal mb-10">You May Also Love</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
