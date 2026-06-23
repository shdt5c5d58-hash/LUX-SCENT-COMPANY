'use client'

import Link from 'next/link'
import { Product } from '@/lib/products'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '@/context/CartContext'

export default function ProductCard({ product }: { product: Product }) {
  const { dispatch } = useCart()

  const quickAdd = () => {
    dispatch({
      type: 'ADD_ITEM',
      item: {
        product,
        selectedSize: product.sizes[1] ?? product.sizes[0],
        quantity: 1,
      },
    })
    dispatch({ type: 'TOGGLE_CART' })
  }

  return (
    <article className="group">
      <Link href={`/shop/${product.slug}`} className="block">
        {/* Product visual */}
        <div
          className={`relative w-full aspect-[3/4] bg-gradient-to-br ${product.gradient} overflow-hidden`}
        >
          {/* Decorative candle silhouette */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
            {/* Flame */}
            <div className="w-2 h-4 bg-lux-gold/80 rounded-full blur-[2px] animate-pulse" />
            {/* Candle body */}
            <div className="w-14 h-32 bg-white/10 border border-white/20 rounded-sm backdrop-blur-sm flex items-end pb-3 justify-center">
              <span className="font-serif text-white/40 text-[9px] tracking-widest uppercase text-center leading-tight px-1">
                {product.name}
              </span>
            </div>
            {/* Base */}
            <div className="w-16 h-2 bg-white/10 rounded-sm" />
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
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

          {/* Quick add on hover */}
          <button
            onClick={(e) => {
              e.preventDefault()
              quickAdd()
            }}
            className="absolute bottom-0 left-0 right-0 bg-lux-charcoal/95 text-white text-[10px] tracking-[0.2em] uppercase font-semibold py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2"
          >
            <ShoppingBag size={12} />
            Quick Add
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="mt-4">
        <p className="text-[10px] tracking-[0.2em] uppercase text-lux-gold font-medium mb-1">
          {product.collection}
        </p>
        <Link href={`/shop/${product.slug}`}>
          <h3 className="font-serif text-lg text-lux-charcoal hover:text-lux-gold transition-colors leading-tight">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-lux-muted mt-1">{product.scent}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="font-serif text-lux-charcoal">
            From £{Math.min(...product.sizes.map((s) => s.price))}
          </span>
        </div>
      </div>
    </article>
  )
}
