import {
  PenTool, Image as ImageIcon, Sparkles, FileImage, Layout, CreditCard,
  Megaphone, BookOpen, UtensilsCrossed,
  Film, Youtube, Clapperboard, Scissors, Captions, Video,
  MapPin, BadgeCheck, Search, CalendarDays, Star, BarChart3,
  ArrowRight, Check,
} from 'lucide-react';

type Sub = { icon: React.ElementType; label: string };

const categories: {
  title: string;
  tagline: string;
  image: string;
  accent: string;
  icon: React.ElementType;
  subs: Sub[];
}[] = [
  {
    title: 'Graphic Design',
    tagline: 'Brand assets that make your business look premium everywhere.',
    image: 'https://images.pexels.com/photos/3781338/pexels-photo-3781338.jpeg?auto=compress&cs=tinysrgb&w=700&h=460&fit=crop',
    accent: 'from-fuchsia-500/20 to-pink-500/10',
    icon: PenTool,
    subs: [
      { icon: Sparkles, label: 'Logo Design' },
      { icon: ImageIcon, label: 'Brand Identity' },
      { icon: Layout, label: 'Social Media Creatives' },
      { icon: FileImage, label: 'Flyers' },
      { icon: BookOpen, label: 'Brochures' },
      { icon: CreditCard, label: 'Business Cards' },
      { icon: Megaphone, label: 'Banners' },
      { icon: UtensilsCrossed, label: 'Menu Design' },
    ],
  },
  {
    title: 'Video Editing',
    tagline: 'Scroll-stopping videos that turn views into customers.',
    image: 'https://images.pexels.com/photos/3379934/pexels-photo-3379934.jpeg?auto=compress&cs=tinysrgb&w=700&h=460&fit=crop',
    accent: 'from-violet-500/20 to-indigo-500/10',
    icon: Film,
    subs: [
      { icon: Scissors, label: 'Reels Editing' },
      { icon: Megaphone, label: 'Promotional Videos' },
      { icon: Youtube, label: 'YouTube Videos' },
      { icon: Clapperboard, label: 'Advertisement Videos' },
      { icon: Video, label: 'Short-form Content' },
      { icon: Captions, label: 'Motion Graphics (Basic)' },
    ],
  },
  {
    title: 'Google Business Profile Management',
    tagline: 'Get found by nearby customers and build trust with reviews.',
    image: 'https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=700&h=460&fit=crop',
    accent: 'from-blue-500/20 to-cyan-500/10',
    icon: MapPin,
    subs: [
      { icon: MapPin, label: 'Profile Setup' },
      { icon: BadgeCheck, label: 'Verification Support' },
      { icon: Search, label: 'Optimization' },
      { icon: CalendarDays, label: 'Weekly Posts' },
      { icon: Star, label: 'Review Management' },
      { icon: Search, label: 'Local SEO' },
      { icon: BarChart3, label: 'Monthly Reports' },
    ],
  },
];

export default function CreativeServices() {
  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow reveal">More From Veloqtech</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            Design, Video &amp; Local SEO — All In One Place
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            Beyond websites, we help your brand look sharp, sound professional, and get discovered
            by customers in your area.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <article
              key={cat.title}
              className="reveal group rounded-xl3 overflow-hidden border border-primary-200 bg-white shadow-card transition-all duration-500 hover:shadow-lift hover:-translate-y-1.5 flex flex-col"
              data-delay={i * 90}
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.accent}`} />
                <img
                  src={cat.image}
                  alt={`${cat.title} by Veloqtech`}
                  loading="lazy"
                  className="relative h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/70 via-primary-900/10 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 backdrop-blur">
                  <cat.icon className="h-4 w-4 text-secondary" />
                  <span className="text-xs font-semibold text-primary-900">{cat.title}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-heading text-lg font-bold text-primary-900">{cat.title}</h3>
                <p className="mt-1.5 text-sm text-primary-600 leading-relaxed">{cat.tagline}</p>

                <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2.5">
                  {cat.subs.map((s) => (
                    <li key={s.label} className="flex items-center gap-2 text-sm text-primary-700">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-secondary/10 text-secondary">
                        <s.icon className="h-3.5 w-3.5" />
                      </span>
                      {s.label}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:gap-2.5 transition-all"
                >
                  Get Started
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Trust strip */}
        <div className="reveal mt-12 rounded-xl3 bg-primary-50/60 border border-primary-100 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5" data-delay="200">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white shadow-glow">
              <Check className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-heading text-base font-bold text-primary-900">One team for your entire digital presence</h3>
              <p className="text-sm text-primary-600">Website, branding, video, and local SEO — working together.</p>
            </div>
          </div>
          <a href="#contact" className="btn btn-primary shrink-0">
            Book Free Consultation
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
