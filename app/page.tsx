import Link from 'next/link'
import { ArrowRight, Flame } from 'lucide-react'
import { getFeaturedProducts, products } from '@/lib/products'
import ProductCard from '@/components/ProductCard'

export default function HomePage() {
  const featured = getFeaturedProducts()
  const newArrivals = products.filter((p) => p.new)

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative min-h-screen bg-lux-black flex items-center overflow-hidden">
        {/* Background texture / gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-lux-black via-[#1A140A] to-lux-black" />
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(ellipse at 70% 50%, #C9A87022 0%, transparent 60%),
                              radial-gradient(ellipse at 20% 80%, #C9A87011 0%, transparent 50%)`
          }}
        />

        {/* Decorative candle — large */}
        <div className="absolute right-[8%] top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2 opacity-25">
          <div className="w-4 h-8 bg-lux-gold rounded-full blur-md animate-pulse" />
          <div className="w-28 h-72 border border-lux-gold/30 rounded-sm" />
          <div className="w-32 h-3 border border-lux-gold/20 rounded-sm" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
          <div className="max-w-2xl">
            <p className="text-lux-gold text-xs tracking-[0.3em] uppercase font-medium mb-6 animate-fade-in">
              Luxury Home Fragrance
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white leading-[1.05] tracking-tight mb-8">
              Scent is the
              <br />
              <em className="gold-text not-italic">language</em>
              <br />
              of memory.
            </h1>
            <p className="text-white/60 text-lg leading-relaxed max-w-lg mb-12">
              Every LUX SCENT candle is hand-poured with 100% natural wax and the finest fragrance oils — crafted to fill your home with warmth, beauty, and a story.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 bg-lux-gold text-lux-black text-sm tracking-[0.15em] uppercase font-semibold px-8 py-4 hover:bg-lux-gold-light transition-colors"
              >
                Explore the Collection
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 border border-white/20 text-white text-sm tracking-[0.15em] uppercase font-semibold px-8 py-4 hover:border-lux-gold/40 hover:text-lux-gold transition-colors"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-lux-gold animate-pulse" />
          <span className="text-lux-gold text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        </div>
      </section>

      {/* ─── BRAND PROMISE STRIP ─── */}
      <section className="bg-lux-ivory border-y border-lux-warm py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: '◈',
                title: '100% Natural Wax',
                desc: 'Every candle is poured with pure coconut-soy wax for a clean, even, soot-free burn.',
              },
              {
                icon: '◉',
                title: 'Hand-Poured in Small Batches',
                desc: 'Crafted individually to ensure the highest quality and the truest scent throw.',
              },
              {
                icon: '◇',
                title: 'Fine Fragrance Oils',
                desc: 'We source the finest raw ingredients to create complex, long-lasting fragrances.',
              },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center gap-3">
                <span className="text-lux-gold text-2xl">{item.icon}</span>
                <h3 className="font-serif text-lg text-lux-charcoal">{item.title}</h3>
                <p className="text-sm text-lux-muted leading-relaxed max-w-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ─── */}
      <section className="py-24 bg-lux-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="text-lux-gold text-xs tracking-[0.25em] uppercase font-medium mb-3">Curated for You</p>
              <h2 className="font-serif text-4xl md:text-5xl text-lux-charcoal">Featured</h2>
            </div>
            <Link
              href="/shop"
              className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-lux-charcoal hover:text-lux-gold transition-colors font-medium"
            >
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 text-center md:hidden">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-lux-charcoal hover:text-lux-gold transition-colors font-medium border-b border-lux-charcoal/30 pb-1"
            >
              View All Products <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FULL-WIDTH EDITORIAL BANNER ─── */}
      <section className="relative bg-lux-charcoal py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(ellipse at 30% 50%, #C9A87033 0%, transparent 60%)`
          }}
        />
        {/* Decorative lines */}
        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-lux-gold/20 to-transparent" />
        <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-lux-gold/20 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-lux-gold text-xs tracking-[0.3em] uppercase font-medium mb-6">
            The LUX SCENT Philosophy
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-8">
            &ldquo;A great candle does not just scent a room.<br className="hidden md:block" />
            It transforms it.&rdquo;
          </h2>
          <p className="text-white/50 text-base leading-relaxed max-w-2xl mx-auto mb-10">
            We believe fragrance is one of life&apos;s most profound pleasures. Each LUX SCENT candle begins with a vision — a place, a feeling, a moment — and is realised through the finest natural wax and meticulously blended fragrance oils.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-3 border border-lux-gold/40 text-lux-gold text-xs tracking-[0.2em] uppercase font-semibold px-8 py-4 hover:bg-lux-gold hover:text-lux-black transition-all"
          >
            Discover Our Story <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* ─── NEW ARRIVALS ─── */}
      {newArrivals.length > 0 && (
        <section className="py-24 bg-lux-ivory">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-end justify-between mb-14">
              <div>
                <p className="text-lux-gold text-xs tracking-[0.25em] uppercase font-medium mb-3">Just Arrived</p>
                <h2 className="font-serif text-4xl md:text-5xl text-lux-charcoal">New Arrivals</h2>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── COLLECTIONS GRID ─── */}
      <section className="py-24 bg-lux-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-lux-gold text-xs tracking-[0.25em] uppercase font-medium mb-3">Explore</p>
            <h2 className="font-serif text-4xl md:text-5xl text-lux-charcoal">Our Collections</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                name: 'Signature',
                desc: 'Our founding collection. Timeless, complex, and deeply refined.',
                href: '/collections#signature',
                gradient: 'from-[#1C1408] to-[#3A2A10]',
              },
              {
                name: 'Nocturne',
                desc: 'For the hours after dark. Deep, sensual, and mysterious.',
                href: '/collections#nocturne',
                gradient: 'from-[#0D0A1C] to-[#1C1830]',
              },
              {
                name: 'Elements',
                desc: 'Inspired by the natural world — air, earth, sea, and light.',
                href: '/collections#elements',
                gradient: 'from-[#0A1A0A] to-[#182818]',
              },
            ].map((col) => (
              <Link key={col.name} href={col.href} className="group relative overflow-hidden">
                <div className={`bg-gradient-to-br ${col.gradient} aspect-[4/5] flex flex-col justify-end p-8`}>
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-lux-gold text-[10px] tracking-[0.25em] uppercase font-medium mb-2">Collection</p>
                    <h3 className="font-serif text-3xl text-white mb-3">{col.name}</h3>
                    <p className="text-white/50 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {col.desc}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-lux-gold text-xs tracking-widest uppercase">
                      Explore <ArrowRight size={12} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NATURAL WAX CALLOUT ─── */}
      <section className="bg-lux-black py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-lux-gold text-xs tracking-[0.25em] uppercase font-medium mb-6">Our Craft</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight mb-6">
                Pure at the source.<br />
                <span className="gold-text">Natural at heart.</span>
              </h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Every single LUX SCENT candle is poured with a blend of 100% natural coconut and soy wax — chosen for its exceptional purity and its ability to carry fragrance beautifully. Unlike paraffin, natural wax burns cleanly, evenly, and for longer, giving you more hours with the scents you love.
              </p>
              <p className="text-white/60 leading-relaxed mb-10">
                Our wicks are cotton-core, free from zinc or lead, and trimmed to the ideal length before every pour. The result is a candle that behaves perfectly from first light to last.
              </p>
              <Link
                href="/about#craft"
                className="inline-flex items-center gap-3 text-lux-gold text-xs tracking-[0.2em] uppercase font-semibold hover:gap-5 transition-all"
              >
                Learn About Our Process <ArrowRight size={14} />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '100%', label: 'Natural Wax', sub: 'Coconut & Soy blend' },
                { value: '55h', label: 'Burn Time', sub: 'Per 250g candle' },
                { value: '8', label: 'Collections', sub: 'Unique fragrance stories' },
                { value: '∞', label: 'Crafted with care', sub: 'In every single pour' },
              ].map((stat) => (
                <div key={stat.label} className="border border-white/10 p-6 hover:border-lux-gold/30 transition-colors">
                  <p className="font-serif text-3xl gold-text mb-2">{stat.value}</p>
                  <p className="text-white text-sm font-medium">{stat.label}</p>
                  <p className="text-white/40 text-xs mt-1">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── GIFT SETS CTA ─── */}
      <section className="py-24 bg-lux-ivory">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#1A1408] to-[#2E2410] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-lux-gold text-xs tracking-[0.25em] uppercase font-medium mb-4">For Every Occasion</p>
              <h2 className="font-serif text-3xl md:text-4xl text-white leading-tight max-w-md">
                Gift the extraordinary.<br />Give the gift of scent.
              </h2>
            </div>
            <Link
              href="/shop?category=set"
              className="flex-shrink-0 bg-lux-gold text-lux-black text-xs tracking-[0.2em] uppercase font-semibold px-10 py-4 hover:bg-lux-gold-light transition-colors whitespace-nowrap"
            >
              Shop Gift Sets
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
