import { useState } from 'react';
import { Mail, Send, Check, Loader2 } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 4000);
    }, 900);
  };

  return (
    <section className="py-16 bg-primary-50/40 border-y border-primary-100">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="reveal grid h-12 w-12 mx-auto place-items-center rounded-2xl bg-gradient-to-br from-secondary to-accent text-white shadow-glow">
            <Mail className="h-6 w-6" />
          </span>
          <h2 className="reveal mt-5 font-heading text-3xl font-extrabold text-primary-900 text-balance" data-delay="60">
            Stay Updated
          </h2>
          <p className="reveal mt-3 text-primary-600 text-pretty" data-delay="120">
            Receive practical tips about websites, SEO, and growing your business online.
          </p>

          {status === 'success' ? (
            <div className="reveal mt-8 inline-flex items-center gap-2 rounded-full bg-success/10 px-5 py-3 text-success font-semibold">
              <Check className="h-5 w-5" />
              You're subscribed. Welcome aboard!
            </div>
          ) : (
            <form onSubmit={submit} className="reveal mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" data-delay="180">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 rounded-full border border-primary-200 bg-white px-5 py-3 text-[15px] text-primary-900 placeholder:text-primary-400 transition-colors focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
              />
              <button type="submit" disabled={status === 'loading'} className="btn btn-primary disabled:opacity-70">
                {status === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                Subscribe
              </button>
            </form>
          )}
          <p className="reveal mt-4 text-xs text-primary-400" data-delay="240">
            No spam. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
