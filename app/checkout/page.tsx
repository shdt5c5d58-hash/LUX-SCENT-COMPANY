'use client'

import { useState } from 'react'
import { useCart } from '@/context/CartContext'
import Link from 'next/link'
import { ArrowLeft, Lock } from 'lucide-react'

export default function CheckoutPage() {
  const { state, cartTotal } = useCart()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    email: '', firstName: '', lastName: '', address: '', city: '', postcode: '', country: 'United Kingdom',
    cardNumber: '', cardExpiry: '', cardCvc: '', nameOnCard: '',
  })

  const shipping = cartTotal >= 75 ? 0 : 5.95
  const total = cartTotal + shipping

  if (state.items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-lux-cream pt-20">
        <div className="text-center">
          <p className="font-serif text-3xl text-lux-charcoal mb-4">Your bag is empty</p>
          <Link href="/shop" className="text-lux-gold text-sm uppercase tracking-widest hover:underline">
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-lux-cream pt-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-12">
          <Link href="/" className="font-serif text-2xl tracking-[0.25em] text-lux-charcoal">
            LUX SCENT
          </Link>
          <div className="flex items-center gap-3 text-xs tracking-widest uppercase text-lux-muted">
            <Lock size={12} className="text-lux-gold" />
            Secure Checkout
          </div>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-12">
          {[{ n: 1, label: 'Information' }, { n: 2, label: 'Payment' }].map(({ n, label }) => (
            <div key={n} className="flex items-center gap-2">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${step >= n ? 'bg-lux-charcoal text-white' : 'border border-lux-warm text-lux-muted'}`}>
                {n}
              </div>
              <span className={`text-xs tracking-widest uppercase ${step >= n ? 'text-lux-charcoal' : 'text-lux-muted'}`}>
                {label}
              </span>
              {n < 2 && <span className="mx-2 text-lux-warm">—</span>}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            {step === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); setStep(2) }} className="space-y-6">
                <h2 className="font-serif text-2xl text-lux-charcoal mb-6">Shipping Information</h2>

                <div>
                  <label className="block text-xs tracking-widest uppercase text-lux-muted mb-2">Email</label>
                  <input type="email" required value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-lux-warm px-4 py-3 text-sm focus:outline-none focus:border-lux-gold/60 bg-white"
                    placeholder="your@email.com" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-lux-muted mb-2">First Name</label>
                    <input type="text" required value={form.firstName}
                      onChange={e => setForm({ ...form, firstName: e.target.value })}
                      className="w-full border border-lux-warm px-4 py-3 text-sm focus:outline-none focus:border-lux-gold/60 bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-lux-muted mb-2">Last Name</label>
                    <input type="text" required value={form.lastName}
                      onChange={e => setForm({ ...form, lastName: e.target.value })}
                      className="w-full border border-lux-warm px-4 py-3 text-sm focus:outline-none focus:border-lux-gold/60 bg-white" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase text-lux-muted mb-2">Address</label>
                  <input type="text" required value={form.address}
                    onChange={e => setForm({ ...form, address: e.target.value })}
                    className="w-full border border-lux-warm px-4 py-3 text-sm focus:outline-none focus:border-lux-gold/60 bg-white" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-lux-muted mb-2">City</label>
                    <input type="text" required value={form.city}
                      onChange={e => setForm({ ...form, city: e.target.value })}
                      className="w-full border border-lux-warm px-4 py-3 text-sm focus:outline-none focus:border-lux-gold/60 bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-lux-muted mb-2">Postcode</label>
                    <input type="text" required value={form.postcode}
                      onChange={e => setForm({ ...form, postcode: e.target.value })}
                      className="w-full border border-lux-warm px-4 py-3 text-sm focus:outline-none focus:border-lux-gold/60 bg-white" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase text-lux-muted mb-2">Country</label>
                  <select value={form.country} onChange={e => setForm({ ...form, country: e.target.value })}
                    className="w-full border border-lux-warm px-4 py-3 text-sm focus:outline-none focus:border-lux-gold/60 bg-white">
                    <option>United Kingdom</option>
                    <option>United States</option>
                    <option>France</option>
                    <option>Germany</option>
                    <option>Other</option>
                  </select>
                </div>

                <button type="submit"
                  className="w-full bg-lux-charcoal text-white text-xs tracking-[0.2em] uppercase font-semibold py-4 hover:bg-lux-black transition-colors mt-4">
                  Continue to Payment
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={e => { e.preventDefault(); alert('Order placed! (Demo)') }} className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <button onClick={() => setStep(1)} className="text-lux-muted hover:text-lux-charcoal transition-colors">
                    <ArrowLeft size={16} />
                  </button>
                  <h2 className="font-serif text-2xl text-lux-charcoal">Payment</h2>
                </div>

                <div className="bg-lux-ivory border border-lux-warm p-4 text-xs text-lux-muted">
                  Shipping to: {form.firstName} {form.lastName}, {form.address}, {form.city}, {form.postcode}
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase text-lux-muted mb-2">Card Number</label>
                  <input type="text" placeholder="1234 5678 9012 3456" maxLength={19}
                    value={form.cardNumber} onChange={e => setForm({ ...form, cardNumber: e.target.value })}
                    className="w-full border border-lux-warm px-4 py-3 text-sm focus:outline-none focus:border-lux-gold/60 bg-white" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-lux-muted mb-2">Expiry</label>
                    <input type="text" placeholder="MM / YY" maxLength={7}
                      value={form.cardExpiry} onChange={e => setForm({ ...form, cardExpiry: e.target.value })}
                      className="w-full border border-lux-warm px-4 py-3 text-sm focus:outline-none focus:border-lux-gold/60 bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-lux-muted mb-2">CVC</label>
                    <input type="text" placeholder="123" maxLength={4}
                      value={form.cardCvc} onChange={e => setForm({ ...form, cardCvc: e.target.value })}
                      className="w-full border border-lux-warm px-4 py-3 text-sm focus:outline-none focus:border-lux-gold/60 bg-white" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs tracking-widest uppercase text-lux-muted mb-2">Name on Card</label>
                  <input type="text" value={form.nameOnCard}
                    onChange={e => setForm({ ...form, nameOnCard: e.target.value })}
                    className="w-full border border-lux-warm px-4 py-3 text-sm focus:outline-none focus:border-lux-gold/60 bg-white" />
                </div>

                <button type="submit"
                  className="w-full bg-lux-gold text-lux-black text-xs tracking-[0.2em] uppercase font-semibold py-4 hover:bg-lux-gold-light transition-colors flex items-center justify-center gap-3 mt-4">
                  <Lock size={13} />
                  Place Order · £{total.toFixed(2)}
                </button>

                <p className="text-center text-xs text-lux-muted">
                  This is a demo checkout. No real payment will be processed.
                </p>
              </form>
            )}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="bg-lux-ivory border border-lux-warm p-8">
              <h3 className="font-serif text-xl text-lux-charcoal mb-6">Order Summary</h3>
              <ul className="space-y-4 mb-6">
                {state.items.map(item => (
                  <li key={`${item.product.id}-${item.selectedSize.label}`} className="flex gap-3 items-center">
                    <div className={`w-12 h-12 flex-shrink-0 bg-gradient-to-br ${item.product.gradient} relative`}>
                      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-lux-muted text-white text-[9px] rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-lux-charcoal truncate">{item.product.name}</p>
                      <p className="text-xs text-lux-muted">{item.selectedSize.label}</p>
                    </div>
                    <span className="text-sm text-lux-charcoal">£{(item.selectedSize.price * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-lux-warm pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-lux-muted">Subtotal</span>
                  <span>£{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-lux-muted">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `£${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between font-serif text-lg pt-2 border-t border-lux-warm mt-2">
                  <span>Total</span>
                  <span>£{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
