import { useRef, useState } from 'react';
import { MoveHorizontal, Zap, Search, Smartphone, BarChart3 } from 'lucide-react';

const improvements = [
  { icon: BarChart3, label: 'Better Design' },
  { icon: Zap, label: 'Better Speed' },
  { icon: Smartphone, label: 'Better Mobile' },
  { icon: Search, label: 'Better SEO' },
];

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  return (
    <section className="section-pad bg-primary-50/40">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow reveal">Before &amp; After</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            See The Difference
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            Drag the slider to compare an outdated website with a Veloqtech redesign.
          </p>
        </div>

        <div className="reveal mt-12 max-w-4xl mx-auto" data-delay="160">
          <div
            ref={ref}
            className="relative aspect-[16/10] rounded-xl3 overflow-hidden border border-primary-200 shadow-lift select-none cursor-ew-resize"
            onMouseDown={(e) => { dragging.current = true; update(e.clientX); }}
            onMouseMove={(e) => dragging.current && update(e.clientX)}
            onMouseUp={() => (dragging.current = false)}
            onMouseLeave={() => (dragging.current = false)}
            onTouchStart={(e) => update(e.touches[0].clientX)}
            onTouchMove={(e) => update(e.touches[0].clientX)}
          >
            {/* After (full) */}
            <img
              src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=900&h=563&fit=crop"
              alt="Veloqtech redesign — modern website"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
              draggable={false}
            />
            <span className="absolute top-4 right-4 rounded-full bg-success px-3 py-1 text-xs font-semibold text-white">
              Veloqtech Redesign
            </span>

            {/* Before (clipped via clip-path) */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <img
                src="https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=900&h=563&fit=crop"
                alt="Old website — outdated design"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover grayscale"
                draggable={false}
              />
              <span className="absolute top-4 left-4 rounded-full bg-primary-900 px-3 py-1 text-xs font-semibold text-white">
                Old Website
              </span>
            </div>

            {/* Handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lift"
              style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 grid h-10 w-10 place-items-center rounded-full bg-white shadow-lift text-primary-700">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {improvements.map((imp) => (
              <div key={imp.label} className="flex items-center gap-2.5 rounded-xl2 border border-primary-100 bg-white px-4 py-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-success/10 text-success">
                  <imp.icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-primary-700">{imp.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
