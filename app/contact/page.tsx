'use client'

import { useState } from 'react'
import { Mail, MapPin, Clock } from 'lucide-react'

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      {/* Header */}
      <div className="bg-lux-black pt-36 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-lux-gold text-xs tracking-[0.3em] uppercase font-medium mb-4">Get in Touch</p>
          <h1 className="font-serif text-5xl md:text-6xl text-white">Contact Us</h1>
          <div className="h-px bg-gradient-to-r from-lux-gold/40 to-transparent mt-8 max-w-xs" />
        </div>
      </div>

      {/* Content */}
      <section className="py-20 bg-lux-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              {sent ? (
                <div className="border border-lux-gold/30 bg-lux-ivory p-12 text-center">
                  <span className="text-4xl text-lux-gold block mb-4">◈</span>
                  <h2 className="font-serif text-3xl text-lux-charcoal mb-4">Thank you</h2>
                  <p className="text-lux-muted leading-relaxed">
                    We&apos;ve received your message and will be in touch within 1–2 business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="font-serif text-3xl text-lux-charcoal mb-8">Send a Message</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase text-lux-muted mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-lux-warm bg-white px-4 py-3 text-sm text-lux-charcoal placeholder:text-lux-muted/50 focus:outline-none focus:border-lux-gold/60 transition-colors"
                        placeholder="Full name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-[0.15em] uppercase text-lux-muted mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full border border-lux-warm bg-white px-4 py-3 text-sm text-lux-charcoal placeholder:text-lux-muted/50 focus:outline-none focus:border-lux-gold/60 transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-lux-muted mb-2">
                      Subject
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      required
                      className="w-full border border-lux-warm bg-white px-4 py-3 text-sm text-lux-charcoal focus:outline-none focus:border-lux-gold/60 transition-colors"
                    >
                      <option value="">Select a subject</option>
                      <option>Order Enquiry</option>
                      <option>Product Question</option>
                      <option>Wholesale / Stockist</option>
                      <option>Press & Media</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs tracking-[0.15em] uppercase text-lux-muted mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full border border-lux-warm bg-white px-4 py-3 text-sm text-lux-charcoal placeholder:text-lux-muted/50 focus:outline-none focus:border-lux-gold/60 transition-colors resize-none"
                      placeholder="Tell us how we can help..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-lux-charcoal text-white text-xs tracking-[0.2em] uppercase font-semibold px-10 py-4 hover:bg-lux-black transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact info */}
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="font-serif text-3xl text-lux-charcoal mb-8">Get in Touch</h2>
                <p className="text-lux-text leading-relaxed text-sm">
                  We love hearing from our community. Whether you have a question about an order, want to learn more about our candles, or are interested in stocking LUX SCENT — we&apos;re here.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    title: 'Email',
                    value: 'hello@luxscent.com',
                    sub: 'We reply within 1–2 business days.',
                  },
                  {
                    icon: Clock,
                    title: 'Studio Hours',
                    value: 'Mon–Fri, 9am–5pm',
                    sub: 'GMT / London time',
                  },
                  {
                    icon: MapPin,
                    title: 'Atelier',
                    value: 'London, United Kingdom',
                    sub: 'Visits by appointment only.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <item.icon size={18} className="text-lux-gold flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs tracking-widest uppercase text-lux-muted mb-1">{item.title}</p>
                      <p className="text-lux-charcoal font-medium text-sm">{item.value}</p>
                      <p className="text-lux-muted text-xs mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border border-lux-warm bg-lux-ivory p-6">
                <p className="text-xs tracking-widest uppercase text-lux-gold mb-3">Wholesale Enquiries</p>
                <p className="text-sm text-lux-text leading-relaxed">
                  Interested in stocking LUX SCENT in your boutique, hotel, or spa? We&apos;d love to hear from you. Please select &ldquo;Wholesale / Stockist&rdquo; in the form and share some details about your business.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
