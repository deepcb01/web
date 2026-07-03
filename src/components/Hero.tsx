import { useEffect, useRef } from 'react';
import {
  Star, ArrowRight, Check, Smartphone, Zap, Search, ShieldCheck,
  Monitor, TrendingUp, MessageCircle, CalendarCheck, Star as StarIcon,
} from 'lucide-react';

const trust = [
  { label: 'Mobile Friendly', icon: Smartphone },
  { label: 'Fast Loading', icon: Zap },
  { label: 'SEO Ready', icon: Search },
  { label: 'Secure Website', icon: ShieldCheck },
  { label: 'Responsive Design', icon: Monitor },
];

const metrics = ['100% Responsive', 'Lightning Fast', 'SEO Optimized', 'Premium UI'];

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);

  // Subtle mouse parallax on the floating cards
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const cards = stage.querySelectorAll<HTMLElement>('[data-depth]');
    const onMove = (e: MouseEvent) => {
      const r = stage.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / r.width;
      const dy = (e.clientY - cy) / r.height;
      cards.forEach((c) => {
        const depth = parseFloat(c.dataset.depth || '1');
        c.style.transform = `translate(${dx * depth * 18}px, ${dy * depth * 18}px)`;
      });
    };
    stage.addEventListener('mousemove', onMove);
    return () => stage.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 mesh-bg" />
      <div className="absolute inset-0 -z-10 grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="absolute -top-24 -left-24 -z-10 h-96 w-96 rounded-full bg-secondary/20 blur-3xl animate-pulse-glow" />
      <div className="absolute top-1/3 -right-24 -z-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      <div className="container-x pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-10 items-center">
          {/* Left */}
          <div className="max-w-2xl">
            <span className="eyebrow reveal">
              <span className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-warning text-warning" />
                ))}
              </span>
              Trusted Digital Partner
            </span>

            <h1 className="reveal mt-5 font-heading text-display font-extrabold text-primary-900 text-balance" data-delay="60">
              Build a Digital Presence That{' '}
              <span className="gradient-text">Wins Customer Trust.</span>
            </h1>

            <p className="reveal mt-6 text-lg text-primary-600 max-w-xl text-pretty" data-delay="120">
              Veloqtech creates premium business websites that are fast, mobile-friendly,
              SEO-ready, and designed to help businesses build trust, generate enquiries,
              and grow with confidence.
            </p>

            <div className="reveal mt-8 flex flex-wrap items-center gap-3" data-delay="180">
              <a href="#contact" className="btn btn-primary">
                Book Free Consultation
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#portfolio" className="btn btn-secondary">
                View Our Portfolio
              </a>
            </div>

            <ul className="reveal mt-8 flex flex-wrap gap-x-5 gap-y-2.5" data-delay="240" aria-label="Trust indicators">
              {trust.map((t) => (
                <li key={t.label} className="flex items-center gap-2 text-sm font-medium text-primary-700">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-success/10 text-success">
                    <Check className="h-3 w-3" />
                  </span>
                  {t.label}
                </li>
              ))}
            </ul>

            <div className="reveal mt-8 flex flex-wrap gap-2.5" data-delay="300">
              {metrics.map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-primary-200 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-primary-700 backdrop-blur"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Right — floating mockup */}
          <div ref={stageRef} className="relative h-[460px] sm:h-[540px] lg:h-[600px]">
            {/* Glow */}
            <div className="absolute inset-10 -z-10 rounded-full bg-gradient-to-tr from-secondary/30 via-accent/20 to-transparent blur-3xl" />

            {/* Main browser mockup */}
            <div data-depth="0.4" className="absolute left-1/2 top-1/2 w-[92%] -translate-x-1/2 -translate-y-1/2">
              <div className="rounded-xl3 border border-primary-200/70 bg-white shadow-lift overflow-hidden animate-float-slow">
                <div className="flex items-center gap-1.5 border-b border-primary-100 bg-primary-50/60 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
                  <div className="ml-3 flex-1 rounded-md bg-white border border-primary-200 px-3 py-1 text-[11px] text-primary-400">
                    veloqtech.com
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-secondary to-accent" />
                      <div className="h-3 w-20 rounded bg-primary-200" />
                    </div>
                    <div className="hidden sm:flex gap-3">
                      <div className="h-2.5 w-10 rounded bg-primary-100" />
                      <div className="h-2.5 w-10 rounded bg-primary-100" />
                      <div className="h-2.5 w-12 rounded bg-secondary/30" />
                    </div>
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="col-span-2 h-24 rounded-xl bg-gradient-to-br from-secondary/10 via-accent/10 to-transparent border border-primary-100 p-4">
                      <div className="h-2.5 w-24 rounded bg-primary-300" />
                      <div className="mt-3 h-4 w-40 rounded bg-primary-200" />
                      <div className="mt-2 h-2.5 w-28 rounded bg-primary-100" />
                    </div>
                    <div className="h-20 rounded-xl bg-white border border-primary-100 p-3">
                      <div className="h-2 w-12 rounded bg-primary-200" />
                      <div className="mt-2 text-xl font-bold text-primary-900">2.4k</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] text-success">
                        <TrendingUp className="h-3 w-3" /> +18%
                      </div>
                    </div>
                    <div className="h-20 rounded-xl bg-white border border-primary-100 p-3">
                      <div className="h-2 w-12 rounded bg-primary-200" />
                      <div className="mt-2 text-xl font-bold text-primary-900">98</div>
                      <div className="mt-1 text-[10px] text-accent-600">Performance</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Analytics card */}
            <div data-depth="1.2" className="absolute -left-2 sm:left-2 bottom-6 w-44">
              <div className="rounded-2xl glass p-4 animate-float" style={{ animationDelay: '0.6s' }}>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-primary-500">Analytics</span>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-secondary/10 text-secondary">
                    <TrendingUp className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-2 text-2xl font-extrabold text-primary-900">+148%</div>
                <div className="mt-2 flex items-end gap-1 h-10">
                  {[40, 55, 35, 70, 50, 85, 65].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-secondary/30 to-accent"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* WhatsApp notification */}
            <div data-depth="1.6" className="absolute right-0 top-6 w-52">
              <div className="rounded-2xl glass p-3.5 animate-float" style={{ animationDelay: '1.2s' }}>
                <div className="flex items-start gap-2.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-success text-white">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-primary-900">New Booking</span>
                      <span className="text-[10px] text-primary-400">now</span>
                    </div>
                    <p className="text-[11px] text-primary-600 mt-0.5 truncate">
                      Appointment confirmed via WhatsApp
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google review card */}
            <div data-depth="1.4" className="absolute right-2 bottom-20 w-48">
              <div className="rounded-2xl glass p-3.5 animate-float-slow">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-warning to-accent" />
                  <div>
                    <div className="text-[11px] font-semibold text-primary-900">Google Review</div>
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon key={i} className="h-2.5 w-2.5 fill-warning text-warning" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-primary-600 leading-snug">
                  "Best website investment we've made."
                </p>
              </div>
            </div>

            {/* Booking confirmation chip */}
            <div data-depth="0.9" className="absolute left-4 top-4">
              <div className="rounded-full glass px-3 py-1.5 flex items-center gap-2 animate-float" style={{ animationDelay: '0.3s' }}>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-success/15 text-success">
                  <CalendarCheck className="h-3 w-3" />
                </span>
                <span className="text-[11px] font-semibold text-primary-700">Booking confirmed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-primary-400">
        <span className="text-[11px] font-medium uppercase tracking-widest">Scroll</span>
        <span className="grid h-9 w-5 place-items-start rounded-full border-2 border-primary-300 p-1">
          <span className="h-1.5 w-1.5 rounded-full bg-primary-400 animate-scroll-mouse" />
        </span>
      </div>
    </section>
  );
}
