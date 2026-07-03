import {
  Code2, Hash, FileCode2, Atom, Grid3x3, Server, Layers, Boxes,
  Cloud, GitBranch, BarChart3, Database,
} from 'lucide-react';

const tech = [
  { name: 'HTML5', icon: Hash, desc: 'Semantic structure' },
  { name: 'CSS3', icon: Layers, desc: 'Modern styling' },
  { name: 'JavaScript', icon: Code2, desc: 'Interactivity' },
  { name: 'React', icon: Atom, desc: 'Component UI' },
  { name: 'Next.js', icon: Grid3x3, desc: 'Full-stack framework' },
  { name: 'Node.js', icon: Server, desc: 'Backend runtime' },
  { name: 'WordPress', icon: FileCode2, desc: 'CMS websites' },
  { name: 'WooCommerce', icon: Boxes, desc: 'E-commerce' },
  { name: 'Supabase', icon: Database, desc: 'Database & auth' },
  { name: 'Cloudflare', icon: Cloud, desc: 'CDN & security' },
  { name: 'GitHub', icon: GitBranch, desc: 'Version control' },
  { name: 'Analytics', icon: BarChart3, desc: 'GA4 & GSC' },
];

export default function TechStack() {
  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow reveal">Technology Stack</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            Technologies We Use
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            A modern, reliable stack chosen for speed, security, and long-term maintainability.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {tech.map((t, i) => (
            <div
              key={t.name}
              className="reveal group flex flex-col items-center text-center gap-3 rounded-2xl border border-primary-100 bg-primary-50/30 p-5 transition-all duration-300 hover:bg-white hover:shadow-card hover:-translate-y-1"
              data-delay={(i % 6) * 50}
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-secondary shadow-card transition-transform duration-300 group-hover:scale-110">
                <t.icon className="h-6 w-6" />
              </span>
              <div>
                <div className="text-sm font-bold text-primary-900">{t.name}</div>
                <div className="text-xs text-primary-500 mt-0.5">{t.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
