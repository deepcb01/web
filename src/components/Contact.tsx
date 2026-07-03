import { useState } from 'react';
import { Phone, Mail, MessageCircle, Clock, MapPin, Send, Check, Loader2 } from 'lucide-react';
import { site } from '../lib/config';

const services = [
  'Business Website', 'Landing Page', 'E-Commerce', 'Booking System',
  'Website Redesign', 'SEO Setup', 'Maintenance',
  'Graphic Design', 'Video Editing', 'Google Business Profile',
  'Other',
];

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [form, setForm] = useState({
    name: '', business: '', phone: '', email: '', service: services[0], message: '',
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    // Simulated submission — swap for FormSubmit/EmailJS/Supabase later.
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', business: '', phone: '', email: '', service: services[0], message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1200);
  };

  const field = (name: keyof typeof form, label: string, type = 'text', placeholder = '') => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-primary-700 mb-1.5">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required
        value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        placeholder={placeholder}
        className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-[15px] text-primary-900 placeholder:text-primary-400 transition-colors focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
      />
    </div>
  );

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left — info */}
          <div>
            <span className="eyebrow reveal">Contact</span>
            <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
              Let's Talk About Your Business
            </h2>
            <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
              Whether you need a new website, a redesign, or a digital solution, we'd love to learn
              more about your business. Tell us about your project and we'll get back to you within 24 hours.
            </p>

            <div className="reveal mt-8 space-y-3" data-delay="180">
              {[
                { icon: Phone, label: 'Phone', value: site.phone, href: site.phoneHref },
                { icon: Mail, label: 'Email', value: site.email, href: site.emailHref },
                { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: site.whatsappHref },
                { icon: Clock, label: 'Business Hours', value: site.hours },
                { icon: MapPin, label: 'Location', value: site.address },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href || undefined}
                  target={c.href?.startsWith('http') ? '_blank' : undefined}
                  rel={c.href?.startsWith('http') ? 'noreferrer' : undefined}
                  className="flex items-center gap-4 rounded-2xl border border-primary-100 bg-primary-50/40 p-4 transition-colors hover:bg-primary-50 hover:border-primary-200"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-secondary shadow-card">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-primary-400">{c.label}</div>
                    <div className="text-[15px] font-semibold text-primary-900">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="reveal mt-6 rounded-2xl overflow-hidden border border-primary-200 h-56" data-delay="240">
              <iframe
                title="Veloqtech office location"
                src="https://www.google.com/maps?q=Agartala%2C%20Tripura&output=embed"
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right — form */}
          <div className="reveal" data-delay="120">
            <form
              onSubmit={onSubmit}
              className="rounded-xl3 border border-primary-200 bg-white shadow-lift p-6 sm:p-8"
            >
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center text-center py-16">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-success/10 text-success">
                    <Check className="h-8 w-8" />
                  </span>
                  <h3 className="mt-5 font-heading text-2xl font-bold text-primary-900">Thank you!</h3>
                  <p className="mt-2 text-primary-600 max-w-sm">
                    We've received your enquiry and will contact you shortly.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="font-heading text-xl font-bold text-primary-900">Send us a message</h3>
                  <p className="mt-1 text-sm text-primary-500">We respond within 24 hours.</p>

                  <div className="mt-6 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      {field('name', 'Your Full Name', 'text', 'John Doe')}
                      {field('business', 'Business Name', 'text', 'Your Business')}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {field('phone', 'Phone Number', 'tel', '+91 90000 00000')}
                      {field('email', 'Email Address', 'email', 'you@example.com')}
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-primary-700 mb-1.5">Service Required</label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-[15px] text-primary-900 transition-colors focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                      >
                        {services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-primary-700 mb-1.5">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us about your project..."
                        className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-[15px] text-primary-900 placeholder:text-primary-400 transition-colors focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 resize-none"
                      />
                    </div>

                    {/* Honeypot */}
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="btn btn-primary w-full disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send My Enquiry
                        </>
                      )}
                    </button>
                    <p className="text-center text-xs text-primary-400">
                      Your information is safe and never shared.
                    </p>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
