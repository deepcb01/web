import { Award, Smartphone, Search, Gauge, Accessibility, ShieldCheck, LifeBuoy } from 'lucide-react';

const badges = [
  { icon: Award, label: 'Modern Web Standards' },
  { icon: Smartphone, label: 'Responsive Design' },
  { icon: Search, label: 'SEO Best Practices' },
  { icon: Gauge, label: 'Performance Optimized' },
  { icon: Accessibility, label: 'Accessibility Ready' },
  { icon: ShieldCheck, label: 'Secure Development' },
  { icon: LifeBuoy, label: 'Professional Support' },
];

export default function Awards() {
  return (
    <section className="py-16 bg-primary-50/40 border-y border-primary-100">
      <div className="container-x">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow reveal">Awards &amp; Certifications</span>
          <h2 className="reveal mt-4 font-heading text-3xl font-extrabold text-primary-900 text-balance" data-delay="60">
            Commitment to Quality
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
          {badges.map((b, i) => (
            <div key={b.label} className="reveal flex flex-col items-center text-center gap-3 rounded-2xl border border-primary-100 bg-white p-5" data-delay={i * 50}>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-secondary/10 to-accent/10 text-secondary">
                <b.icon className="h-6 w-6" />
              </span>
              <span className="text-xs font-semibold text-primary-700 leading-tight">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
