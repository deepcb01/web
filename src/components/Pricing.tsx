import { Check, ArrowRight, Sparkles, Rocket, Building2 } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    icon: Sparkles,
    tagline: 'For small businesses getting online',
    features: [
      'Up to 5 pages',
      'Mobile-first responsive design',
      'Basic SEO setup',
      'Contact form + WhatsApp',
      'Delivery in 5-7 days',
      '30 days support',
    ],
    highlight: false,
  },
  {
    name: 'Professional',
    icon: Rocket,
    tagline: 'For growing businesses that need more',
    features: [
      'Up to 12 pages',
      'Premium custom design',
      'Advanced SEO setup',
      'Booking / enquiry system',
      'Google Business Profile setup',
      'Performance optimization',
      'Delivery in 10-14 days',
      '90 days support',
    ],
    highlight: true,
  },
  {
    name: 'Business',
    icon: Building2,
    tagline: 'For established businesses going premium',
    features: [
      'Unlimited pages',
      'E-commerce / automation',
      'Custom integrations',
      'Analytics & tracking setup',
      'Priority support',
      'Monthly maintenance',
      'Delivery in 2-4 weeks',
      'Dedicated manager',
    ],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-pad bg-primary-50/40">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow reveal">Simple Pricing</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            Transparent Plans, No Surprises
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            Every project is unique. These starting points help you understand what to expect, then we tailor a quote to your goals.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((p, i) => (
            <div
              key={p.name}
              className={[
                'reveal relative rounded-xl3 p-8 transition-all duration-500 hover:-translate-y-1.5',
                p.highlight
                  ? 'bg-primary-900 text-white shadow-lift border border-primary-800 lg:-mt-4 lg:mb-4'
                  : 'bg-white border border-primary-200 shadow-card',
              ].join(' ')}
              data-delay={i * 80}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-secondary to-accent px-4 py-1 text-xs font-bold text-white shadow-glow">
                  Most Popular
                </span>
              )}
              <div className="flex items-center gap-3">
                <span className={[
                  'grid h-11 w-11 place-items-center rounded-xl',
                  p.highlight ? 'bg-white/10 text-accent-300' : 'bg-secondary/10 text-secondary',
                ].join(' ')}>
                  <p.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className={['font-heading text-xl font-bold', p.highlight ? 'text-white' : 'text-primary-900'].join(' ')}>{p.name}</h3>
                  <p className={['text-xs', p.highlight ? 'text-white/60' : 'text-primary-500'].join(' ')}>{p.tagline}</p>
                </div>
              </div>

              <div className="mt-6">
                <span className={['text-sm', p.highlight ? 'text-white/60' : 'text-primary-500'].join(' ')}>Starting from</span>
                <div className={['mt-1 font-heading text-3xl font-extrabold', p.highlight ? 'text-white' : 'text-primary-900'].join(' ')}>
                  Custom Quote
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span className={[
                      'mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full',
                      p.highlight ? 'bg-accent/20 text-accent-300' : 'bg-success/10 text-success',
                    ].join(' ')}>
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className={p.highlight ? 'text-white/80' : 'text-primary-700'}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={[
                  'btn mt-8 w-full',
                  p.highlight ? 'btn-primary' : 'btn-secondary',
                ].join(' ')}
              >
                Get Free Quote
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
