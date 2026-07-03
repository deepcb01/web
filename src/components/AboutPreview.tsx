import { Target, Eye, Heart, ArrowRight, Check } from 'lucide-react';

const points = [
  'Websites designed to generate enquiries, not just impressions',
  'Clear communication and realistic timelines from day one',
  'Built to grow with your business, not to be rebuilt every year',
];

export default function AboutPreview() {
  return (
    <section id="about" className="section-pad bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — image collage */}
          <div className="reveal relative">
            <div className="relative rounded-xl3 overflow-hidden shadow-lift">
              <img
                src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=900&h=1000&fit=crop"
                alt="Veloqtech team collaborating on a website design"
                loading="lazy"
                className="w-full h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent" />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-4 sm:-left-8 rounded-2xl glass p-5 w-52">
              <div className="text-3xl font-extrabold text-primary-900">7+</div>
              <div className="text-sm text-primary-600 mt-1">Years building digital experiences</div>
            </div>
            <div className="absolute -top-5 -right-3 sm:-right-6 rounded-2xl glass p-4">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-success/15 text-success">
                  <Heart className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-sm font-bold text-primary-900">Client-first</div>
                  <div className="text-[11px] text-primary-500">always</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — copy */}
          <div>
            <span className="eyebrow reveal">About Veloqtech</span>
            <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
              Helping Businesses Build a Strong Online Presence
            </h2>
            <p className="reveal mt-5 text-lg text-primary-600 text-pretty" data-delay="120">
              Veloqtech was created with a simple mission: help businesses present themselves
              professionally online through modern websites and digital experiences that build
              trust and encourage customer action.
            </p>
            <p className="reveal mt-4 text-primary-600 text-pretty" data-delay="160">
              We believe every business deserves a website that reflects the quality of its services.
            </p>

            <div className="reveal mt-8 grid sm:grid-cols-2 gap-4" data-delay="220">
              {[
                { icon: Target, title: 'Our Mission', text: 'Help businesses grow through professional digital experiences.' },
                { icon: Eye, title: 'Our Vision', text: 'Become a trusted digital growth partner for the long term.' },
              ].map((b) => (
                <div key={b.title} className="rounded-xl2 border border-primary-100 bg-primary-50/40 p-5">
                  <b.icon className="h-5 w-5 text-secondary" />
                  <h3 className="mt-3 font-heading font-bold text-primary-900">{b.title}</h3>
                  <p className="mt-1 text-sm text-primary-600">{b.text}</p>
                </div>
              ))}
            </div>

            <ul className="reveal mt-8 space-y-3" data-delay="280">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-primary-700">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/10 text-success">
                    <Check className="h-3 w-3" />
                  </span>
                  <span className="text-[15px]">{p}</span>
                </li>
              ))}
            </ul>

            <div className="reveal mt-9" data-delay="340">
              <a href="#contact" className="btn btn-primary">
                Learn More
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
