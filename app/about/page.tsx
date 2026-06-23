'use client'

import Link from 'next/link'
import { ArrowRight, Flame } from 'lucide-react'

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-lux-black min-h-[70vh] flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-lux-black via-[#1A140A] to-lux-black" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(ellipse at 60% 40%, #C9A87030 0%, transparent 60%)`
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-36">
          <p className="text-lux-gold text-xs tracking-[0.3em] uppercase font-medium mb-6">Our Story</p>
          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl text-white leading-[1.0] max-w-3xl">
            Born from a love of light and scent.
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-lux-cream">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-lux-gold text-xs tracking-[0.25em] uppercase font-medium mb-6">The Beginning</p>
              <h2 className="font-serif text-4xl text-lux-charcoal leading-tight mb-8">
                Every flame has a story.
              </h2>
              <p className="text-lux-text leading-relaxed mb-6">
                LUX SCENT was founded on a simple but powerful belief: that a candle is never just a candle. It is atmosphere. It is memory. It is the quiet transformation of a space into somewhere you truly want to be.
              </p>
              <p className="text-lux-text leading-relaxed">
                Our founders spent years in the world of fine fragrance before turning their attention to the home — convinced that luxury olfactive experiences should not be confined to the skin. The result is LUX SCENT: a collection of candles and home fragrances that hold their own alongside the finest perfumes in the world.
              </p>
            </div>
            <div>
              <div className="bg-gradient-to-br from-[#1A1408] to-[#2E2410] aspect-[3/4] flex items-center justify-center">
                <div className="flex flex-col items-center gap-3 opacity-40">
                  <div className="w-3 h-6 bg-lux-gold rounded-full blur-sm animate-pulse" />
                  <div className="w-20 h-48 border border-lux-gold/40 rounded-sm" />
                  <div className="w-24 h-2 border border-lux-gold/20 rounded-sm" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-lux-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lux-gold text-xs tracking-[0.25em] uppercase font-medium mb-4">What We Stand For</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white">The LUX SCENT Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '◈',
                title: 'Uncompromising Quality',
                desc: 'We source only the finest materials — from our natural wax blends to our high-concentration fragrance oils — because quality is never optional.',
              },
              {
                icon: '◉',
                title: 'Artisan Craft',
                desc: 'Every candle is hand-poured in small batches by skilled artisans. Speed has never been a goal. Perfection has.',
              },
              {
                icon: '◇',
                title: 'Sensory Integrity',
                desc: 'Our fragrances are developed by experienced perfumers and tested rigorously to ensure they perform beautifully in the home — not just in the laboratory.',
              },
              {
                icon: '○',
                title: 'Thoughtful Beauty',
                desc: 'From the vessel to the box, every visual element of LUX SCENT is designed with the same care as the scent itself.',
              },
            ].map((val) => (
              <div key={val.title} className="border border-white/10 p-8 hover:border-lux-gold/30 transition-colors">
                <span className="text-lux-gold text-3xl block mb-6">{val.icon}</span>
                <h3 className="font-serif text-xl text-white mb-4">{val.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craft section */}
      <section id="craft" className="py-24 bg-lux-ivory">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-lux-gold text-xs tracking-[0.25em] uppercase font-medium mb-6">The Craft</p>
              <h2 className="font-serif text-4xl md:text-5xl text-lux-charcoal leading-tight mb-8">
                From raw ingredient<br />to finished flame.
              </h2>

              <div className="space-y-8">
                {[
                  {
                    step: '01',
                    title: 'Natural Wax Selection',
                    desc: 'We use only 100% natural coconut-soy wax — a premium blend chosen for its superior scent throw, clean burn, and luxurious appearance. No paraffin. No compromise.',
                  },
                  {
                    step: '02',
                    title: 'Fragrance Development',
                    desc: 'Working with expert perfumers, we develop each scent through dozens of iterations. Every note is tested for its performance in wax — because scent in perfume behaves very differently to scent in a candle.',
                  },
                  {
                    step: '03',
                    title: 'Hand Pouring',
                    desc: 'Each candle is poured individually by hand at carefully controlled temperatures. This slow, attentive process ensures a perfectly smooth finish and optimal fragrance retention.',
                  },
                  {
                    step: '04',
                    title: 'Curing & Quality Control',
                    desc: 'After pouring, every candle is cured for a minimum of 48 hours, then individually inspected before packaging. Only the best leave our studio.',
                  },
                ].map((step) => (
                  <div key={step.step} className="flex gap-6">
                    <span className="font-serif text-lux-gold text-lg flex-shrink-0 w-8">{step.step}</span>
                    <div>
                      <h3 className="font-serif text-lg text-lux-charcoal mb-2">{step.title}</h3>
                      <p className="text-lux-text text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-br from-[#1A1408] to-[#2E2410] aspect-video flex items-center justify-center">
                <div className="text-center opacity-30">
                  <Flame size={40} className="text-lux-gold mx-auto mb-3" />
                  <p className="font-serif text-white text-sm tracking-widest uppercase">Hand-Poured</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-lux-warm aspect-square flex items-center justify-center p-6 text-center">
                  <div>
                    <p className="font-serif text-4xl text-lux-charcoal mb-2">100%</p>
                    <p className="text-xs tracking-widest uppercase text-lux-muted">Natural Wax</p>
                  </div>
                </div>
                <div className="bg-lux-charcoal aspect-square flex items-center justify-center p-6 text-center">
                  <div>
                    <p className="font-serif text-4xl gold-text mb-2">48h</p>
                    <p className="text-xs tracking-widest uppercase text-white/50">Curing Time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-lux-cream">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="font-serif text-4xl text-lux-charcoal mb-8 leading-tight">
            Ready to experience the world of LUX SCENT?
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-3 bg-lux-charcoal text-white text-xs tracking-[0.2em] uppercase font-semibold px-10 py-4 hover:bg-lux-black transition-colors"
          >
            Shop the Collection <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  )
}
