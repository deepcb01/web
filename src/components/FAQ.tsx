import { useState } from 'react';
import { Plus, MessageCircle } from 'lucide-react';

const faqs = [
  { q: 'How long does development take?', a: 'Most business websites launch within 7-14 days. Larger or custom projects may take 2-4 weeks depending on scope and content readiness.' },
  { q: 'Will my website work on mobile?', a: 'Yes. Every website is designed mobile-first and tested across phones, tablets, and desktops before launch.' },
  { q: 'Do you provide hosting?', a: 'We can set up and manage hosting for you, or deploy to your preferred provider. The website works on any standard hosting platform.' },
  { q: 'Do you provide maintenance?', a: 'Yes. We offer ongoing maintenance plans that include updates, backups, security, and content changes.' },
  { q: 'Can I edit my website myself?', a: 'Absolutely. We can build with a CMS like WordPress or provide a simple editing setup so you can update content without code.' },
  { q: 'Will my website be SEO-friendly?', a: 'Yes. Every site includes semantic HTML, metadata, fast loading, and a clean structure that search engines can crawl and rank.' },
  { q: 'Can you redesign my existing website?', a: 'Yes. We modernise outdated websites while preserving your existing search presence and content where possible.' },
  { q: 'Will my website load fast?', a: 'We optimise images, minimise code, and target Lighthouse performance scores of 95+ on production websites.' },
  { q: 'How do I get started?', a: 'Book a free consultation or message us on WhatsApp. We will learn about your business and recommend the right approach.' },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow reveal">FAQ</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            Frequently Asked Questions
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            Still have questions? We are only a message away.
          </p>
        </div>

        <div className="reveal mt-12 max-w-3xl mx-auto space-y-3" data-delay="160">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={[
                  'rounded-2xl border bg-white transition-all duration-300',
                  isOpen ? 'border-secondary/30 shadow-card' : 'border-primary-200',
                ].join(' ')}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-base font-bold text-primary-900">{f.q}</span>
                  <span className={[
                    'grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300',
                    isOpen ? 'bg-secondary text-white rotate-45' : 'bg-primary-50 text-primary-600',
                  ].join(' ')}>
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div className={[
                  'grid transition-all duration-300 ease-smooth',
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                ].join(' ')}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-[15px] text-primary-600 leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="reveal mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-center" data-delay="220">
          <p className="text-primary-600">Have a different question?</p>
          <a href="#contact" className="btn btn-secondary">
            <MessageCircle className="h-4 w-4" />
            Ask Us Anything
          </a>
        </div>
      </div>
    </section>
  );
}
