import { useState } from 'react'
import PageHero from '@/components/common/PageHero'
import ScrollReveal from '@/components/animations/ScrollReveal'
import MagneticButton from '@/components/animations/MagneticButton'
import { SITE } from '@/constants'
import { FaWhatsapp, FaInstagram, FaPhone } from 'react-icons/fa'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', date: '', guests: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = `Reservation Request\nName: ${form.name}\nPhone: ${form.phone}\nDate: ${form.date}\nGuests: ${form.guests}\nMessage: ${form.message}`
    window.open(`https://wa.me/${SITE.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <>
      <PageHero
        label="Contact"
        title="Reserve Your Table"
        description="Book your experience at Chorum Meenum. We look forward to serving you."
      />

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid gap-16 lg:grid-cols-2">
            <ScrollReveal>
              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { name: 'name', label: 'Full Name', type: 'text', required: true },
                  { name: 'phone', label: 'Phone Number', type: 'tel', required: true },
                  { name: 'date', label: 'Preferred Date', type: 'date', required: true },
                  { name: 'guests', label: 'Number of Guests', type: 'number', required: true },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-[var(--color-muted)]">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      required={field.required}
                      value={form[field.name]}
                      onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                      className="focus-ring w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 text-[var(--color-foreground)] transition-colors focus:border-[var(--color-accent)]"
                    />
                  </div>
                ))}
                <div>
                  <label className="mb-2 block text-xs font-medium uppercase tracking-[0.15em] text-[var(--color-muted)]">
                    Special Requests
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="focus-ring w-full resize-none rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 text-[var(--color-foreground)] transition-colors focus:border-[var(--color-accent)]"
                  />
                </div>
                <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto">
                  Send via WhatsApp
                </MagneticButton>
              </form>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.2}>
              <div className="space-y-8">
                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
                  <h3 className="font-display text-xl font-semibold">Get In Touch</h3>
                  <div className="mt-6 space-y-4">
                    <a href={`tel:${SITE.phone}`} className="flex items-center gap-3 text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]">
                      <FaPhone className="text-[var(--color-accent)]" />
                      {SITE.phone}
                    </a>
                    <a href={`https://wa.me/${SITE.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]">
                      <FaWhatsapp className="text-[var(--color-accent)]" />
                      WhatsApp
                    </a>
                    <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]">
                      {SITE.email}
                    </a>
                    <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]">
                      <FaInstagram className="text-[var(--color-accent)]" />
                      Instagram
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
                  <h3 className="font-display text-xl font-semibold">Location</h3>
                  <p className="mt-4 text-[var(--color-muted)] leading-relaxed">
                    {SITE.address.line1}<br />
                    {SITE.address.line2}<br />
                    {SITE.address.state}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
