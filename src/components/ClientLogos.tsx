import { Sparkles, UtensilsCrossed, HeartPulse, GraduationCap, Dumbbell, ShoppingBag, Hotel, Briefcase } from 'lucide-react';

const categories = [
  { label: 'Beauty Salon', icon: Sparkles },
  { label: 'Restaurant', icon: UtensilsCrossed },
  { label: 'Healthcare', icon: HeartPulse },
  { label: 'Education', icon: GraduationCap },
  { label: 'Fitness', icon: Dumbbell },
  { label: 'Retail', icon: ShoppingBag },
  { label: 'Hospitality', icon: Hotel },
  { label: 'Professional Services', icon: Briefcase },
];

export default function ClientLogos() {
  const row = [...categories, ...categories];
  return (
    <section className="py-12 border-y border-primary-100 bg-white">
      <div className="container-x">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-primary-400">
          Trusted by growing businesses
        </p>
        <div className="mt-8 overflow-hidden mask-fade-x">
          <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
            {row.map((c, i) => (
              <div
                key={i}
                className="flex items-center gap-2.5 rounded-full border border-primary-100 bg-primary-50/50 px-5 py-2.5"
              >
                <c.icon className="h-4 w-4 text-secondary" />
                <span className="text-sm font-semibold text-primary-700 whitespace-nowrap">
                  {c.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
