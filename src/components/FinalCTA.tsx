import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { site } from '../lib/config';

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-primary-900 py-20 lg:py-28">
      {/* Animated background */}
      <div className="absolute inset-0 mesh-bg opacity-40" />
      <div className="absolute -top-20 left-1/4 h-80 w-80 rounded-full bg-secondary/30 blur-3xl animate-pulse-glow" />
      <div className="absolute -bottom-20 right-1/4 h-80 w-80 rounded-full bg-accent/30 blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
      <div className="absolute inset-0 grid-pattern opacity-[0.07]" />

      <div className="container-x relative">
        <div className="max-w-3xl mx-auto text-center">
          <span className="reveal inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent-300 backdrop-blur">
            Let's Build Together
          </span>
          <h2 className="reveal mt-6 font-heading text-display font-extrabold text-white text-balance" data-delay="60">
            Let's Build Something Your{' '}
            <span className="gradient-text">Customers Will Remember.</span>
          </h2>
          <p className="reveal mt-6 text-lg text-white/70 text-pretty" data-delay="120">
            Your website is often the first impression people have of your business. Let's make it a great one.
          </p>

          <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-3" data-delay="180">
            <a href="#contact" className="btn btn-primary">
              <Calendar className="h-4 w-4" />
              Book Free Consultation
            </a>
            <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <a href={site.phoneHref} className="btn btn-ghost">
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>

          <p className="reveal mt-8 text-sm text-white/50" data-delay="240">
            Free consultation · Response within 24 hours · No obligation
          </p>
        </div>
      </div>
    </section>
  );
}
