import { Check, X } from 'lucide-react';

const rows = [
  'Loading Speed',
  'SEO',
  'Mobile Experience',
  'Security',
  'Performance',
  'Accessibility',
  'Conversion Focus',
  'Support',
  'Analytics',
  'Lead Generation',
  'Booking System',
  'WhatsApp Integration',
];

export default function ComparisonTable() {
  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow reveal">Why Our Websites Perform Better</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            Built For Growth, Not Just Looks
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            The difference between a typical website and a Veloqtech website is measurable.
          </p>
        </div>

        <div className="reveal mt-12 max-w-3xl mx-auto" data-delay="160">
          <div className="rounded-xl3 border border-primary-200 shadow-card overflow-hidden">
            <div className="grid grid-cols-3 bg-primary-50">
              <div className="p-5 text-sm font-semibold text-primary-600">Feature</div>
              <div className="p-5 text-center text-sm font-semibold text-primary-500">Typical Website</div>
              <div className="p-5 text-center text-sm font-bold text-secondary">Veloqtech Website</div>
            </div>
            <div className="divide-y divide-primary-100">
              {rows.map((r) => (
                <div key={r} className="grid grid-cols-3 items-center hover:bg-primary-50/40 transition-colors">
                  <div className="p-4 text-sm font-medium text-primary-800">{r}</div>
                  <div className="p-4 flex justify-center">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-danger/10 text-danger">
                      <X className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="p-4 flex justify-center">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-success/10 text-success">
                      <Check className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
