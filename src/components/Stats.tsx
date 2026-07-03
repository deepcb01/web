import { useCountUp } from '../hooks/useCountUp';

type Stat = { value: number; suffix?: string; label: string };

const stats: Stat[] = [
  { value: 120, suffix: '+', label: 'Projects Completed' },
  { value: 95, suffix: '+', label: 'Happy Clients' },
  { value: 24, suffix: '/7', label: 'Support' },
  { value: 98, suffix: '+', label: 'Performance Score' },
  { value: 7, suffix: '+', label: 'Years Experience' },
];

function StatItem({ stat, delay }: { stat: Stat; delay: number }) {
  const { ref, value } = useCountUp<HTMLDivElement>(stat.value);
  return (
    <div
      ref={ref}
      className="reveal text-center"
      data-delay={delay}
    >
      <div className="font-heading text-4xl sm:text-5xl font-extrabold text-white">
        {value}
        <span className="text-accent-400">{stat.suffix}</span>
      </div>
      <div className="mt-2 text-sm font-medium text-white/60 uppercase tracking-wider">
        {stat.label}
      </div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-primary-900 py-20">
      <div className="absolute inset-0 mesh-bg opacity-30" />
      <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />
      <div className="absolute -bottom-20 right-1/4 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
      <div className="container-x relative">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
          {stats.map((s, i) => (
            <StatItem key={s.label} stat={s} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
