import { Zap, Palette, Search, Smartphone, LifeBuoy, TrendingUp, ArrowRight } from 'lucide-react';

const reasons = [
  {
    icon: Zap,
    title: 'Fast Delivery',
    desc: 'Most websites launch within 7-14 days without compromising on quality or detail.',
  },
  {
    icon: Palette,
    title: 'Modern Design',
    desc: 'Clean, conversion-focused interfaces that make your business look premium instantly.',
  },
  {
    icon: Search,
    title: 'SEO Ready',
    desc: 'Built with semantic structure and speed so search engines can find and rank you.',
  },
  {
    icon: Smartphone,
    title: 'Mobile First',
    desc: 'Every page is designed for mobile before desktop, because that is where your customers are.',
  },
  {
    icon: LifeBuoy,
    title: 'Reliable Support',
    desc: 'Ongoing assistance, updates, and guidance long after your website goes live.',
  },
  {
    icon: TrendingUp,
    title: 'Business Growth Focus',
    desc: 'We design for enquiries, bookings, and trust, not just for appearance.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-pad">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow reveal">Why Veloqtech</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            Why Businesses Choose Veloqtech
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            A great website should do more than look beautiful. It should help your business
            attract customers, build credibility, and generate enquiries. That is exactly what we build.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <article
              key={r.title}
              className="reveal card card-hover p-7 group relative overflow-hidden"
              data-delay={i * 70}
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-secondary/5 transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-secondary/10 to-accent/10 text-secondary ring-1 ring-secondary/10 transition-transform duration-300 group-hover:scale-110">
                  <r.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-primary-900">{r.title}</h3>
                <p className="mt-2 text-[15px] text-primary-600 leading-relaxed">{r.desc}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-12 text-center">
          <a href="#contact" className="btn btn-primary">
            Start Your Project
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
