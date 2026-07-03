import { Search, ClipboardList, PenTool, Code, TestTube, Rocket, LifeBuoy, MessagesSquare } from 'lucide-react';

const steps = [
  { icon: MessagesSquare, title: 'Free Consultation', desc: 'We learn about your goals, customers, and requirements.' },
  { icon: Search, title: 'Research', desc: 'We study your industry, competitors, and audience expectations.' },
  { icon: ClipboardList, title: 'Strategy', desc: 'We prepare a clear website strategy aligned with your business.' },
  { icon: PenTool, title: 'Design', desc: 'Modern, user-focused design crafted to build trust.' },
  { icon: Code, title: 'Development', desc: 'Fast, responsive, SEO-ready coding built to last.' },
  { icon: TestTube, title: 'Testing', desc: 'Every page is tested across devices and browsers.' },
  { icon: Rocket, title: 'Launch', desc: 'Your website goes live, optimised and ready for customers.' },
  { icon: LifeBuoy, title: 'Support', desc: 'Continuous assistance whenever you need it.' },
];

export default function Process() {
  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow reveal">How We Work</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            Our Simple Process
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            A clear, proven path from first conversation to long-term support.
          </p>
        </div>

        <div className="mt-16 relative">
          {/* connecting line */}
          <div className="hidden lg:block absolute left-0 right-0 top-7 h-px bg-gradient-to-r from-transparent via-primary-200 to-transparent" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
            {steps.map((s, i) => (
              <div key={s.title} className="reveal relative" data-delay={i * 60}>
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white border border-primary-200 shadow-card text-secondary transition-all duration-300 hover:bg-secondary hover:text-white hover:scale-110">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <span className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-primary-900 text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-primary-900">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-primary-600 max-w-[15rem]">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
