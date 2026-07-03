import {
  Globe, Layout, Briefcase, ShoppingCart, CalendarClock, RefreshCw,
  Wrench, Search, MapPin, MessageCircle, Workflow, ArrowRight,
} from 'lucide-react';

const services = [
  { icon: Globe, title: 'Business Website', desc: 'A professional website that helps customers learn about your business, trust your brand, and contact you easily.' },
  { icon: Layout, title: 'Landing Page', desc: 'High-converting landing pages focused on generating enquiries, bookings, or sales.' },
  { icon: Briefcase, title: 'Portfolio Website', desc: 'Showcase your work through a modern, visually engaging online portfolio.' },
  { icon: ShoppingCart, title: 'E-Commerce', desc: 'Sell products online with a clean, fast, and secure shopping experience.' },
  { icon: CalendarClock, title: 'Booking Systems', desc: 'Let customers book appointments and services online, any time, on any device.' },
  { icon: RefreshCw, title: 'Website Redesign', desc: 'Modernise an outdated website without losing your existing search presence.' },
  { icon: Wrench, title: 'Website Maintenance', desc: 'Ongoing updates, backups, security, and content changes handled for you.' },
  { icon: Search, title: 'SEO Setup', desc: 'On-page SEO, metadata, and structure that helps customers find you on Google.' },
  { icon: MapPin, title: 'Google Business Profile', desc: 'Optimise your local presence so nearby customers find you first.' },
  { icon: MessageCircle, title: 'WhatsApp Integration', desc: 'Turn website visitors into conversations with one-click WhatsApp contact.' },
  { icon: Workflow, title: 'Business Automation', desc: 'Reduce manual work with smart workflows for bookings, follow-ups, and enquiries.' },
];

export default function ServicesPreview() {
  return (
    <section id="services" className="section-pad relative">
      <div className="absolute inset-0 -z-10 mesh-bg opacity-50" />
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow reveal">What We Do</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            Digital Solutions Designed Around Your Business
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            Every business has different goals. Instead of one-size-fits-all packages, we build
            websites and digital systems tailored to your industry, customers, and long-term growth.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="reveal card card-hover p-7 group"
              data-delay={(i % 3) * 70}
            >
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white shadow-glow transition-transform duration-300 group-hover:scale-110">
                  <s.icon className="h-6 w-6" />
                </span>
                <ArrowRight className="h-5 w-5 text-primary-300 transition-all duration-300 group-hover:text-secondary group-hover:translate-x-1" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold text-primary-900">{s.title}</h3>
              <p className="mt-2 text-[15px] text-primary-600 leading-relaxed">{s.desc}</p>
            </article>
          ))}
        </div>

        <div className="reveal mt-12 flex flex-wrap items-center justify-between gap-6 rounded-xl3 bg-primary-900 p-8 lg:p-10 text-white">
          <div>
            <h3 className="font-heading text-2xl font-bold">Not sure which service you need?</h3>
            <p className="mt-2 text-white/70">Tell us about your business and we will recommend the right approach.</p>
          </div>
          <a href="#contact" className="btn btn-ghost shrink-0">
            Get Free Recommendation
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
