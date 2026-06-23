'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'What wax do you use in your candles?',
    a: 'Every LUX SCENT candle is hand-poured using a premium blend of 100% natural coconut and soy wax. We chose this blend for its exceptional scent throw, clean burn, and beautiful finish. We never use paraffin wax.',
  },
  {
    q: 'How long will my candle burn?',
    a: 'Our 250g (Medium) candles have a burn time of approximately 45–55 hours when used correctly. Our 150g candles burn for 35–40 hours, and our 400g candles for up to 70–80 hours.',
  },
  {
    q: 'How do I care for my LUX SCENT candle?',
    a: 'For the best burn experience: always trim your wick to 5mm before each use; allow the wax to fully pool on the first burn to prevent tunnelling; keep candles away from draughts; and never burn for more than 4 hours at a time.',
  },
  {
    q: 'When will my order arrive?',
    a: 'UK orders typically arrive within 3–5 business days. Express delivery is available at checkout. International orders usually arrive within 7–14 business days depending on destination.',
  },
  {
    q: 'Do you offer complimentary shipping?',
    a: 'Yes — we offer complimentary standard shipping on all UK orders over £75.',
  },
  {
    q: 'Can I return a candle?',
    a: 'We accept returns on unused, unopened items within 30 days of purchase. If your candle arrives damaged, please contact us within 48 hours and we will arrange a replacement.',
  },
  {
    q: 'Do you offer gift wrapping?',
    a: 'Yes. We offer complimentary luxury gift wrapping, including tissue paper and a ribbon, on all orders. You can also add a handwritten gift message at checkout.',
  },
  {
    q: 'Are your candles safe around pets?',
    a: 'While our candles use natural wax and high-quality fragrance oils, we recommend caution around pets — particularly cats, who can be sensitive to certain essential oils. Always burn candles in well-ventilated spaces and keep out of reach of animals.',
  },
  {
    q: 'Do you do wholesale or corporate orders?',
    a: 'Yes — we work with boutique hotels, spas, and retailers. Please visit our Contact page and select "Wholesale / Stockist" to get in touch.',
  },
]

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <>
      <div className="bg-lux-black pt-36 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-lux-gold text-xs tracking-[0.3em] uppercase font-medium mb-4">Help Centre</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">Frequently Asked Questions</h1>
          <div className="h-px bg-gradient-to-r from-lux-gold/40 to-transparent mt-8 max-w-xs" />
        </div>
      </div>

      <section className="py-20 bg-lux-cream">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-lux-warm">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-lux-ivory transition-colors"
                >
                  <span className="font-serif text-lg text-lux-charcoal">{faq.q}</span>
                  {open === i ? (
                    <Minus size={16} className="text-lux-gold flex-shrink-0" />
                  ) : (
                    <Plus size={16} className="text-lux-muted flex-shrink-0" />
                  )}
                </button>
                {open === i && (
                  <div className="px-6 pb-6 text-sm text-lux-text leading-relaxed border-t border-lux-warm pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 text-center border border-lux-warm bg-lux-ivory p-10">
            <p className="font-serif text-2xl text-lux-charcoal mb-4">Still have a question?</p>
            <p className="text-lux-muted text-sm mb-6">Our team is always happy to help.</p>
            <a
              href="/contact"
              className="inline-block bg-lux-charcoal text-white text-xs tracking-[0.2em] uppercase font-semibold px-8 py-4 hover:bg-lux-black transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
