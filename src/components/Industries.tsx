import { Sparkles, UtensilsCrossed, Hotel, Stethoscope, Dumbbell, GraduationCap, ShoppingBag, Briefcase, ArrowRight } from 'lucide-react';

const industries = [
  { icon: Sparkles, title: 'Beauty Parlours', desc: 'Showcase services, pricing, gallery, reviews, and online appointments.' },
  { icon: UtensilsCrossed, title: 'Restaurants', desc: 'Menus, reservations, locations, and contact in a premium experience.' },
  { icon: Hotel, title: 'Hotels', desc: 'Booking-focused websites with galleries, room details, and enquiry forms.' },
  { icon: Stethoscope, title: 'Clinics', desc: 'Help patients find information, book appointments, and build confidence.' },
  { icon: Dumbbell, title: 'Gyms', desc: 'Membership plans, trainer profiles, schedules, and online joining.' },
  { icon: GraduationCap, title: 'Education', desc: 'Courses, admissions, testimonials, and a modern learning interface.' },
  { icon: ShoppingBag, title: 'Retail', desc: 'Products, categories, and a clean shopping interface that converts.' },
  { icon: Briefcase, title: 'Professional Services', desc: 'Build authority for law firms, accountants, and consultants.' },
];

export default function Industries() {
  return (
    <section id="industries" className="section-pad">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow reveal">Industries We Serve</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            Businesses We Help Grow
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            From beauty parlours to law firms, we build websites tailored to the way your industry works.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((ind, i) => (
            <article
              key={ind.title}
              className="reveal card card-hover p-6 group"
              data-delay={(i % 4) * 60}
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-secondary/10 to-accent/10 text-secondary ring-1 ring-secondary/10 transition-transform duration-300 group-hover:scale-110">
                <ind.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-heading text-base font-bold text-primary-900">{ind.title}</h3>
              <p className="mt-1.5 text-sm text-primary-600 leading-relaxed">{ind.desc}</p>
              <a href="#contact" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:gap-2.5 transition-all">
                Explore Solutions
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
