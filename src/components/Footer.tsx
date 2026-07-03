import { Linkedin, Instagram, Facebook, Github, MessageCircle, ArrowUpRight, MapPin, Mail, Phone } from 'lucide-react';
import { site } from '../lib/config';

const cols = [
  {
    title: 'Services',
    links: ['Business Website', 'Landing Page', 'E-Commerce', 'Booking System', 'SEO Setup', 'Maintenance', 'Graphic Design', 'Video Editing', 'GBP Management'],
  },
  {
    title: 'Industries',
    links: ['Beauty Parlours', 'Restaurants', 'Clinics', 'Hotels', 'Gyms', 'Education'],
  },
  {
    title: 'Company',
    links: ['About', 'Portfolio', 'Pricing', 'Blog', 'Contact', 'Careers'],
  },
];

const socials = [
  { icon: Linkedin, href: site.social.linkedin, label: 'LinkedIn' },
  { icon: Instagram, href: site.social.instagram, label: 'Instagram' },
  { icon: Facebook, href: site.social.facebook, label: 'Facebook' },
  { icon: Github, href: site.social.github, label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary-900 text-white">
      <div className="absolute inset-0 mesh-bg opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-secondary/40 to-transparent" />

      <div className="container-x relative py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white">
                <span className="font-heading text-lg font-extrabold">V</span>
              </span>
              <span className="font-heading text-lg font-extrabold tracking-tight">Veloqtech</span>
            </a>
            <p className="mt-4 text-sm text-white/60 leading-relaxed max-w-xs">
              Veloqtech helps businesses build professional online experiences through modern
              websites, thoughtful design, and practical digital solutions.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-all hover:bg-secondary hover:text-white hover:border-secondary"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map((col) => (
            <div key={col.title}>
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white/90">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="group inline-flex items-center gap-1 text-sm text-white/60 hover:text-white transition-colors">
                      {l}
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white/90">Get in Touch</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                {site.address}
              </li>
              <li>
                <a href={site.emailHref} className="flex items-center gap-2.5 hover:text-white transition-colors">
                  <Mail className="h-4 w-4 shrink-0 text-accent-400" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="flex items-center gap-2.5 hover:text-white transition-colors">
                  <Phone className="h-4 w-4 shrink-0 text-accent-400" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                  <MessageCircle className="h-4 w-4 shrink-0 text-accent-400" />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs text-white/50">© {new Date().getFullYear()} Veloqtech. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/50">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
