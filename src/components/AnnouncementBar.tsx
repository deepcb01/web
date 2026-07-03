import { Rocket, Clock, Phone } from 'lucide-react';
import { site } from '../lib/config';

export default function AnnouncementBar() {
  return (
    <div className="relative z-50 bg-primary-900 text-white text-xs sm:text-[13px]">
      <div className="container-x flex h-9 items-center justify-between gap-4">
        <p className="flex items-center gap-2 truncate">
          <Rocket className="h-3.5 w-3.5 text-accent-400 shrink-0" aria-hidden />
          <span className="truncate">
            Helping local businesses grow with premium websites &amp; digital solutions.
          </span>
        </p>
        <div className="hidden md:flex items-center gap-5 text-white/70">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-accent-400" aria-hidden />
            Response within 24 hours
          </span>
          <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Phone className="h-3.5 w-3.5 text-accent-400" aria-hidden />
            {site.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
