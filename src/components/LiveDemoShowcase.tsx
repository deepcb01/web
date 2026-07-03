import { Sparkles, UtensilsCrossed, Hotel, Stethoscope, Dumbbell, GraduationCap, ShoppingBag, Home, Scale, ExternalLink, Smartphone } from 'lucide-react';

const demos = [
  { label: 'Beauty Parlour', icon: Sparkles, img: 'beauty-parlour-website-demo', accent: 'from-pink-500/20 to-rose-500/10' },
  { label: 'Restaurant', icon: UtensilsCrossed, img: 'restaurant-website-demo', accent: 'from-amber-500/20 to-orange-500/10' },
  { label: 'Hotel', icon: Hotel, img: 'hotel-website-demo', accent: 'from-secondary/20 to-accent/10' },
  { label: 'Clinic', icon: Stethoscope, img: 'clinic-website-demo', accent: 'from-teal-500/20 to-cyan-500/10' },
  { label: 'Gym', icon: Dumbbell, img: 'gym-website-demo', accent: 'from-violet-500/20 to-fuchsia-500/10' },
  { label: 'Academy', icon: GraduationCap, img: 'academy-website-demo', accent: 'from-blue-500/20 to-indigo-500/10' },
  { label: 'Retail Shop', icon: ShoppingBag, img: 'retail-website-demo', accent: 'from-emerald-500/20 to-green-500/10' },
  { label: 'Real Estate', icon: Home, img: 'real-estate-website-demo', accent: 'from-yellow-500/20 to-amber-500/10' },
  { label: 'Law Firm', icon: Scale, img: 'law-firm-website-demo', accent: 'from-slate-500/20 to-primary-900/10' },
];

export default function LiveDemoShowcase() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-primary-50/40" />
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow reveal">Live Demo Gallery</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            Explore Our Live Website Demos
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            See how your business could look with a modern, premium website built by Veloqtech.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {demos.map((d, i) => (
            <article
              key={d.label}
              className="reveal group relative rounded-xl3 overflow-hidden border border-primary-200 bg-white shadow-card transition-all duration-500 hover:shadow-lift hover:-translate-y-1.5"
              data-delay={(i % 3) * 80}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${d.accent}`} />
                <img
                  src={`https://images.pexels.com/photos/264819/pexels-photo-264819.jpeg?auto=compress&cs=tinysrgb&w=600&h=375&fit=crop`}
                  alt={`${d.label} website demo preview`}
                  loading="lazy"
                  className="relative h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/70 via-primary-900/10 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 backdrop-blur">
                  <d.icon className="h-4 w-4 text-secondary" />
                  <span className="text-xs font-semibold text-primary-900">{d.label}</span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <button className="flex-1 btn btn-primary text-xs py-2">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Preview
                  </button>
                  <button className="flex-1 btn btn-ghost text-xs py-2 bg-white/15">
                    <Smartphone className="h-3.5 w-3.5" />
                    Mobile
                  </button>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-base font-bold text-primary-900">{d.label} Website</h3>
                <p className="mt-1 text-sm text-primary-600">
                  A premium, conversion-focused design tailored for {d.label.toLowerCase()} businesses.
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
