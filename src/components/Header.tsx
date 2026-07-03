import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle, Calendar } from 'lucide-react';
import { nav, site } from '../lib/config';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 120 && y > last) setHidden(true);
      else setHidden(false);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = nav.map((n) => n.href);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.querySelector(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={[
        'sticky top-0 z-40 transition-all duration-500',
        hidden ? '-translate-y-full' : 'translate-y-0',
      ].join(' ')}
    >
      <div
        className={[
          'transition-all duration-500',
          scrolled
            ? 'bg-white/85 backdrop-blur-xl shadow-soft border-b border-primary-200/60'
            : 'bg-transparent',
        ].join(' ')}
      >
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-2.5 group" aria-label="Veloqtech home">
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-secondary to-accent text-white shadow-glow">
              <span className="font-heading text-lg font-extrabold">V</span>
              <span className="absolute inset-0 rounded-xl ring-1 ring-white/30" />
            </span>
            <span className="font-heading text-lg font-extrabold tracking-tight text-primary-900">
              Veloqtech
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={[
                  'relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors',
                  active === item.href
                    ? 'text-secondary-600'
                    : 'text-primary-600 hover:text-primary-900',
                ].join(' ')}
              >
                {item.label}
                {active === item.href && (
                  <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-secondary" />
                )}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-primary-200 text-primary-700 hover:bg-success hover:text-white hover:border-success transition-colors"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="h-[18px] w-[18px]" />
            </a>
            <a href="#contact" className="btn btn-primary text-sm">
              <Calendar className="h-4 w-4" />
              Book Free Consultation
            </a>
          </div>

          <button
            className="lg:hidden grid h-10 w-10 place-items-center rounded-full border border-primary-200 text-primary-800"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={[
          'lg:hidden fixed inset-0 z-50 transition-opacity duration-300',
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        ].join(' ')}
      >
        <div className="absolute inset-0 bg-primary-900/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
        <div
          className={[
            'absolute right-0 top-0 h-full w-[82%] max-w-sm bg-white shadow-lift p-6 flex flex-col',
            'transition-transform duration-500 ease-smooth',
            menuOpen ? 'translate-x-0' : 'translate-x-full',
          ].join(' ')}
        >
          <div className="flex items-center justify-between mb-8">
            <span className="font-heading text-lg font-extrabold text-primary-900">Menu</span>
            <button
              className="grid h-10 w-10 place-items-center rounded-full border border-primary-200"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-xl text-base font-medium text-primary-800 hover:bg-primary-50 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3 pt-6">
            <a href="#contact" onClick={() => setMenuOpen(false)} className="btn btn-primary w-full">
              Book Free Consultation
            </a>
            <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-whatsapp w-full">
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
