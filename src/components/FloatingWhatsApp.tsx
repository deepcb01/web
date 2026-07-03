import { useEffect, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { site } from '../lib/config';

export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  const [tooltip, setTooltip] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setTooltip(true), 1500);
    return () => clearTimeout(t);
  }, [show]);

  return (
    <div
      className={[
        'fixed bottom-5 right-5 z-50 flex items-center gap-3 transition-all duration-500',
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none',
      ].join(' ')}
    >
      {tooltip && (
        <div className="relative hidden sm:flex items-center gap-2 rounded-full bg-white shadow-lift px-4 py-2.5 pr-9">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-success/15 text-success">
            <MessageCircle className="h-4 w-4" />
          </span>
          <div>
            <div className="text-xs font-bold text-primary-900">Need help?</div>
            <div className="text-[11px] text-primary-500">Chat with us</div>
          </div>
          <button
            onClick={() => setTooltip(false)}
            aria-label="Dismiss"
            className="absolute right-2 top-1/2 -translate-y-1/2 grid h-5 w-5 place-items-center rounded-full text-primary-400 hover:text-primary-700"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}
      <a
        href={site.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-success text-white shadow-lift transition-transform hover:scale-110"
      >
        <span className="absolute inset-0 rounded-full bg-success animate-ping opacity-20" />
        <MessageCircle className="relative h-7 w-7" />
      </a>
    </div>
  );
}
