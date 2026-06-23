'use client'

import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { X, Minus, Plus, ShoppingBag } from 'lucide-react'

export default function CartDrawer() {
  const { state, dispatch, cartTotal, cartCount } = useCart()

  if (!state.isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm"
        onClick={() => dispatch({ type: 'CLOSE_CART' })}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 z-[80] h-full w-full max-w-md bg-lux-cream flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-lux-warm">
          <div>
            <h2 className="font-serif text-xl text-lux-charcoal">Your Bag</h2>
            <p className="text-xs text-lux-muted mt-0.5">{cartCount} {cartCount === 1 ? 'item' : 'items'}</p>
          </div>
          <button
            onClick={() => dispatch({ type: 'CLOSE_CART' })}
            className="text-lux-muted hover:text-lux-charcoal transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag size={40} className="text-lux-warm" />
              <p className="font-serif text-xl text-lux-charcoal">Your bag is empty</p>
              <p className="text-sm text-lux-muted">Explore our collections to find your perfect scent.</p>
              <Link
                href="/shop"
                onClick={() => dispatch({ type: 'CLOSE_CART' })}
                className="mt-2 bg-lux-charcoal text-white text-xs tracking-[0.15em] uppercase font-medium px-8 py-3 hover:bg-lux-black transition-colors"
              >
                Shop Now
              </Link>
            </div>
          ) : (
            <ul className="space-y-6">
              {state.items.map((item) => (
                <li
                  key={`${item.product.id}-${item.selectedSize.label}`}
                  className="flex gap-4 pb-6 border-b border-lux-warm last:border-0"
                >
                  {/* Color block representing candle */}
                  <div
                    className={`w-20 h-20 rounded-sm flex-shrink-0 bg-gradient-to-br ${item.product.gradient} flex items-center justify-center`}
                  >
                    <span className="font-serif text-white/60 text-xs text-center px-1 leading-tight">
                      {item.product.name}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h3 className="font-serif text-sm text-lux-charcoal">{item.product.name}</h3>
                        <p className="text-xs text-lux-muted mt-0.5">
                          {item.selectedSize.label} · {item.selectedSize.weight}
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          dispatch({
                            type: 'REMOVE_ITEM',
                            productId: item.product.id,
                            sizeLabel: item.selectedSize.label,
                          })
                        }
                        className="text-lux-muted hover:text-lux-charcoal transition-colors flex-shrink-0"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-3 border border-lux-warm">
                        <button
                          onClick={() => {
                            if (item.quantity <= 1) {
                              dispatch({
                                type: 'REMOVE_ITEM',
                                productId: item.product.id,
                                sizeLabel: item.selectedSize.label,
                              })
                            } else {
                              dispatch({
                                type: 'UPDATE_QTY',
                                productId: item.product.id,
                                sizeLabel: item.selectedSize.label,
                                quantity: item.quantity - 1,
                              })
                            }
                          }}
                          className="p-2 hover:bg-lux-warm transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() =>
                            dispatch({
                              type: 'UPDATE_QTY',
                              productId: item.product.id,
                              sizeLabel: item.selectedSize.label,
                              quantity: item.quantity + 1,
                            })
                          }
                          className="p-2 hover:bg-lux-warm transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="font-medium text-sm text-lux-charcoal">
                        £{(item.selectedSize.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="px-6 py-6 border-t border-lux-warm bg-white/50">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-lux-muted">Subtotal</span>
              <span className="font-serif text-lg text-lux-charcoal">£{cartTotal.toFixed(2)}</span>
            </div>
            <p className="text-xs text-lux-muted mb-6">Shipping calculated at checkout</p>
            <Link
              href="/checkout"
              onClick={() => dispatch({ type: 'CLOSE_CART' })}
              className="block w-full bg-lux-charcoal text-white text-xs tracking-[0.15em] uppercase font-semibold py-4 text-center hover:bg-lux-black transition-colors mb-3"
            >
              Checkout · £{cartTotal.toFixed(2)}
            </Link>
            <Link
              href="/cart"
              onClick={() => dispatch({ type: 'CLOSE_CART' })}
              className="block w-full border border-lux-charcoal text-lux-charcoal text-xs tracking-[0.15em] uppercase font-semibold py-3 text-center hover:bg-lux-ivory transition-colors"
            >
              View Bag
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
