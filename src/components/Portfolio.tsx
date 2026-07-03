import { useMemo, useState } from 'react';
import { ExternalLink, FileText, ArrowRight } from 'lucide-react';

type Project = {
  name: string;
  industry: 'Beauty' | 'Restaurant' | 'Clinic' | 'Hotel' | 'Education' | 'Fitness' | 'Retail';
  desc: string;
  tech: string[];
  features: string[];
  img: string;
};

const projects: Project[] = [
  {
    name: 'Glow & Grace Salon',
    industry: 'Beauty',
    desc: 'A premium salon website with online appointment booking and a gallery-led design.',
    tech: ['React', 'Tailwind', 'Supabase'],
    features: ['Booking System', 'Gallery', 'WhatsApp'],
    img: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
  },
  {
    name: 'Saffron Kitchen',
    industry: 'Restaurant',
    desc: 'An elegant restaurant website with menu, reservations, and location discovery.',
    tech: ['React', 'Tailwind'],
    features: ['Reservations', 'Menu', 'Maps'],
    img: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
  },
  {
    name: 'CareWell Clinic',
    industry: 'Clinic',
    desc: 'A clean medical website helping patients find information and book appointments.',
    tech: ['React', 'Supabase'],
    features: ['Appointments', 'Doctor Profiles', 'SEO'],
    img: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
  },
  {
    name: 'Lakeside Stay',
    industry: 'Hotel',
    desc: 'A luxury hotel website with room showcase, gallery, and enquiry forms.',
    tech: ['React', 'Tailwind'],
    features: ['Booking', 'Gallery', 'Enquiry'],
    img: 'https://images.pexels.com/photos/2029722/pexels-photo-2029722.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
  },
  {
    name: 'BrightMinds Academy',
    industry: 'Education',
    desc: 'A modern learning platform with courses, admissions, and testimonials.',
    tech: ['React', 'Supabase'],
    features: ['Courses', 'Admissions', 'Blog'],
    img: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
  },
  {
    name: 'IronCore Fitness',
    industry: 'Fitness',
    desc: 'A bold gym website with membership plans, trainer profiles, and schedules.',
    tech: ['React', 'Tailwind'],
    features: ['Memberships', 'Trainers', 'Schedule'],
    img: 'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
  },
  {
    name: 'Urban Threads',
    industry: 'Retail',
    desc: 'A retail store website with product categories and a clean shopping interface.',
    tech: ['React', 'Tailwind', 'Supabase'],
    features: ['Products', 'Cart', 'Search'],
    img: 'https://images.pexels.com/photos/264819/pexels-photo-264819.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
  },
  {
    name: 'Bloom & Beauty Spa',
    industry: 'Beauty',
    desc: 'A serene spa website with services, pricing, reviews, and WhatsApp booking.',
    tech: ['React', 'Tailwind'],
    features: ['Services', 'Reviews', 'WhatsApp'],
    img: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
  },
  {
    name: 'The Garden Bistro',
    industry: 'Restaurant',
    desc: 'A modern bistro website with food photography and a reservation system.',
    tech: ['React', 'Tailwind'],
    features: ['Reservations', 'Menu', 'Events'],
    img: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
  },
];

const filters = ['All', 'Beauty', 'Restaurant', 'Clinic', 'Hotel', 'Education', 'Fitness', 'Retail'] as const;

export default function Portfolio() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.industry === filter)),
    [filter]
  );

  return (
    <section id="portfolio" className="section-pad bg-white">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow reveal">Selected Projects</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            Our Recent Projects
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            Every website is designed with one goal: generate more enquiries and build customer trust.
          </p>
        </div>

        {/* Filters */}
        <div className="reveal mt-10 flex flex-wrap gap-2" data-delay="160">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={[
                'rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300',
                filter === f
                  ? 'bg-primary-900 text-white shadow-card'
                  : 'bg-primary-50 text-primary-600 hover:bg-primary-100',
              ].join(' ')}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((p, i) => (
            <article
              key={p.name}
              className="reveal group rounded-xl3 overflow-hidden border border-primary-200 bg-white shadow-card transition-all duration-500 hover:shadow-lift hover:-translate-y-1.5"
              data-delay={(i % 3) * 70}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={p.img}
                  alt={`${p.name} — ${p.industry} website by Veloqtech`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary-800 backdrop-blur">
                  {p.industry}
                </span>
                <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <button className="flex-1 btn btn-primary text-xs py-2">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Preview
                  </button>
                  <button className="flex-1 btn btn-ghost text-xs py-2 bg-white/15">
                    <FileText className="h-3.5 w-3.5" />
                    Case Study
                  </button>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-lg font-bold text-primary-900">{p.name}</h3>
                <p className="mt-1.5 text-sm text-primary-600 leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-md bg-primary-50 px-2 py-1 text-[11px] font-medium text-primary-600">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
                  {p.features.map((f) => (
                    <span key={f} className="text-[11px] font-medium text-secondary-600">
                      · {f}
                    </span>
                  ))}
                </div>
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
