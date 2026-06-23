'use client'

import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'

export default function CartPage() {
  const { state, dispatch, cartTotal, cartCount } = useCart()

  return (
    <>
      {/* Header */}
      <div className="bg-lux-black pt-36 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-lux-gold text-xs tracking-[0.3em] uppercase font-medium mb-4">Your Selection</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">Your Bag</h1>
          <div className="h-px bg-gradient-to-r from-lux-gold/40 to-transparent mt-8 max-w-xs" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        {state.items.length === 0 ? (
          <div className="text-center py-24">
            <ShoppingBag size={48} className="text-lux-warm mx-auto mb-6" />
            <p className="font-serif text-3xl text-lux-charcoal mb-4">Your bag is empty</p>
            <p className="text-lux-muted text-sm mb-10">Explore our collections to discover your signature scent.</p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-3 bg-lux-charcoal text-white text-xs tracking-[0.2em] uppercase font-semibold px-10 py-4 hover:bg-lux-black transition-colors"
            >
              Shop Now <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Items */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-lux-warm">
                <p className="text-xs tracking-widest uppercase text-lux-muted">
                  {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
                </p>
                <p className="text-xs tracking-widest uppercase text-lux-muted">Price</p>
              </div>

              <ul className="space-y-8">
                {state.items.map((item) => (
                  <li
                    key={`${item.product.id}-${item.selectedSize.label}`}
                    className="flex gap-6 pb-8 border-b border-lux-warm last:border-0"
                  >
                    {/* Visual */}
                    <Link href={`/shop/${item.product.slug}`} className="flex-shrink-0">
                      <div
                        className={`w-28 h-28 bg-gradient-to-br ${item.product.gradient} flex items-center justify-center`}
                      >
                        <span className="font-serif text-white/40 text-xs text-center px-2 leading-tight">
                          {item.product.name}
                        </span>
                      </div>
                    </Link>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <p className="text-[10px] tracking-[0.2em] uppercase text-lux-gold mb-1">
                            {item.product.collection}
                          </p>
                          <Link href={`/shop/${item.product.slug}`}>
                            <h3 className="font-serif text-xl text-lux-charcoal hover:text-lux-gold transition-colors">
                              {item.product.name}
                            </h3>
                          </Link>
                          <p className="text-xs text-lux-muted mt-1">
                            {item.selectedSize.label} · {item.selectedSize.weight}
                          </p>
                        </div>
                        <span className="font-serif text-lux-charcoal text-lg flex-shrink-0">
                          £{(item.selectedSize.price * item.quantity).toFixed(2)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between mt-6">
                        <div className="flex items-center border border-lux-warm">
                          <button
                            onClick={() => {
                              if (item.quantity <= 1) {
                                dispatch({ type: 'REMOVE_ITEM', productId: item.product.id, sizeLabel: item.selectedSize.label })
                              } else {
                                dispatch({ type: 'UPDATE_QTY', productId: item.product.id, sizeLabel: item.selectedSize.label, quantity: item.quantity - 1 })
                              }
                            }}
                            className="p-3 hover:bg-lux-ivory transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-10 text-center text-sm">{item.quantity}</span>
                          <button
                            onClick={() => dispatch({ type: 'UPDATE_QTY', productId: item.product.id, sizeLabel: item.selectedSize.label, quantity: item.quantity + 1 })}
                            className="p-3 hover:bg-lux-ivory transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        <button
                          onClick={() => dispatch({ type: 'REMOVE_ITEM', productId: item.product.id, sizeLabel: item.selectedSize.label })}
                          className="text-xs tracking-widest uppercase text-lux-muted hover:text-lux-charcoal transition-colors flex items-center gap-1.5"
                        >
                          <X size={12} /> Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-lux-ivory border border-lux-warm p-8 sticky top-28">
                <h2 className="font-serif text-2xl text-lux-charcoal mb-8">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-lux-muted">Subtotal</span>
                    <span className="text-lux-charcoal">£{cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-lux-muted">Shipping</span>
                    <span className="text-lux-charcoal">
                      {cartTotal >= 75 ? 'Complimentary' : 'Calculated at checkout'}
                    </span>
                  </div>
                  {cartTotal >= 75 && (
                    <p className="text-xs text-lux-gold">Complimentary shipping on orders over £75.</p>
                  )}
                </div>

                <div className="border-t border-lux-warm pt-6 mb-8">
                  <div className="flex justify-between">
                    <span className="font-medium text-lux-charcoal">Total</span>
                    <span className="font-serif text-2xl text-lux-charcoal">£{cartTotal.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-lux-muted mt-1">excluding shipping</p>
                </div>

                <Link
                  href="/checkout"
                  className="block w-full bg-lux-charcoal text-white text-xs tracking-[0.2em] uppercase font-semibold py-4 text-center hover:bg-lux-black transition-colors mb-3"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  href="/shop"
                  className="block w-full border border-lux-warm text-lux-muted text-xs tracking-[0.15em] uppercase font-medium py-3 text-center hover:border-lux-charcoal hover:text-lux-charcoal transition-colors"
                >
                  Continue Shopping
                </Link>

                {/* Reassurance */}
                <div className="mt-8 space-y-3">
                  {[
                    'Secure checkout',
                    'Free shipping on orders over £75',
                    'Complimentary gift wrapping available',
                  ].map((item) => (
                    <p key={item} className="flex items-center gap-2 text-xs text-lux-muted">
                      <span className="text-lux-gold">◈</span> {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
