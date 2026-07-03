import { useState } from 'react';
import { Sparkles, ArrowRight, Check, Loader2, FileBarChart } from 'lucide-react';

const industries = ['Beauty Parlour', 'Restaurant', 'Clinic', 'Hotel', 'Gym', 'Retail', 'Real Estate', 'Professional Services', 'Other'];
const challenges = ['No website', 'Outdated website', 'Not ranking on Google', 'Not mobile-friendly', 'Slow loading', 'Not getting enquiries'];

export default function GrowthReport() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    business: '', industry: industries[0], website: '', gbp: 'No', instagram: 'No', challenge: challenges[0], email: '',
  });

  const next = () => setStep((s) => Math.min(s + 1, 3));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 1400);
  };

  const set = (k: keyof typeof data, v: string) => setData({ ...data, [k]: v });

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 -z-10 mesh-bg" />
      <div className="container-x">
        <div className="max-w-3xl mx-auto">
          <div className="text-center">
            <span className="eyebrow reveal">Free AI Lead Magnet</span>
            <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
              Get Your Free Website Growth Report
            </h2>
            <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
              Answer a few quick questions and we'll send you a personalised audit with actionable recommendations.
            </p>
          </div>

          <div className="reveal mt-10 rounded-xl3 border border-primary-200 bg-white shadow-lift overflow-hidden" data-delay="160">
            {done ? (
              <div className="flex flex-col items-center justify-center text-center px-6 py-16">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-success/10 text-success">
                  <Check className="h-8 w-8" />
                </span>
                <h3 className="mt-5 font-heading text-2xl font-bold text-primary-900">Report on its way!</h3>
                <p className="mt-2 text-primary-600 max-w-md">
                  Thanks, {data.business || 'there'}! We'll prepare your personalised growth report and email it within 24 hours.
                </p>
                <a href="#contact" className="btn btn-primary mt-6">
                  Book a Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <>
                {/* Progress bar */}
                <div className="flex items-center gap-2 px-6 sm:px-8 pt-6">
                  {[0, 1, 2, 3].map((s) => (
                    <div key={s} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${s <= step ? 'bg-secondary' : 'bg-primary-100'}`} />
                  ))}
                </div>

                <div className="p-6 sm:p-8">
                  {step === 0 && (
                    <div className="space-y-4">
                      <h3 className="font-heading text-xl font-bold text-primary-900">Tell us about your business</h3>
                      <div>
                        <label className="block text-sm font-medium text-primary-700 mb-1.5">Business Name</label>
                        <input
                          value={data.business}
                          onChange={(e) => set('business', e.target.value)}
                          placeholder="Your business name"
                          className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-[15px] focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-primary-700 mb-1.5">Industry</label>
                        <select
                          value={data.industry}
                          onChange={(e) => set('industry', e.target.value)}
                          className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-[15px] focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        >
                          {industries.map((i) => <option key={i}>{i}</option>)}
                        </select>
                      </div>
                      <div className="flex justify-end pt-2">
                        <button onClick={next} disabled={!data.business} className="btn btn-primary disabled:opacity-50">
                          Continue
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="space-y-4">
                      <h3 className="font-heading text-xl font-bold text-primary-900">Your current online presence</h3>
                      <div>
                        <label className="block text-sm font-medium text-primary-700 mb-1.5">Current Website (if any)</label>
                        <input
                          value={data.website}
                          onChange={(e) => set('website', e.target.value)}
                          placeholder="https://yourwebsite.com"
                          className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-[15px] focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-primary-700 mb-1.5">Google Business Profile?</label>
                          <select value={data.gbp} onChange={(e) => set('gbp', e.target.value)} className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-[15px] focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20">
                            <option>Yes</option><option>No</option><option>Not sure</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-primary-700 mb-1.5">Instagram?</label>
                          <select value={data.instagram} onChange={(e) => set('instagram', e.target.value)} className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-[15px] focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20">
                            <option>Yes</option><option>No</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-between pt-2">
                        <button onClick={back} className="btn btn-secondary">Back</button>
                        <button onClick={next} className="btn btn-primary">Continue <ArrowRight className="h-4 w-4" /></button>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4">
                      <h3 className="font-heading text-xl font-bold text-primary-900">Your biggest challenge</h3>
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {challenges.map((c) => (
                          <button
                            key={c}
                            onClick={() => set('challenge', c)}
                            className={[
                              'rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all',
                              data.challenge === c
                                ? 'border-secondary bg-secondary/5 text-secondary'
                                : 'border-primary-200 text-primary-700 hover:border-primary-300',
                            ].join(' ')}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                      <div className="flex justify-between pt-2">
                        <button onClick={back} className="btn btn-secondary">Back</button>
                        <button onClick={next} className="btn btn-primary">Continue <ArrowRight className="h-4 w-4" /></button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-4">
                      <h3 className="font-heading text-xl font-bold text-primary-900">Where should we send your report?</h3>
                      <div>
                        <label className="block text-sm font-medium text-primary-700 mb-1.5">Email Address</label>
                        <input
                          type="email"
                          value={data.email}
                          onChange={(e) => set('email', e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-[15px] focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        />
                      </div>
                      <div className="rounded-xl bg-primary-50/60 border border-primary-100 p-4 flex items-start gap-3">
                        <FileBarChart className="mt-0.5 h-5 w-5 text-secondary shrink-0" />
                        <p className="text-sm text-primary-600">
                          Your report includes a website review, SEO opportunities, and 3 quick wins for {data.industry.toLowerCase()} businesses.
                        </p>
                      </div>
                      <div className="flex justify-between pt-2">
                        <button onClick={back} className="btn btn-secondary">Back</button>
                        <button onClick={submit} disabled={!data.email || loading} className="btn btn-primary disabled:opacity-50">
                          {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> Preparing...</> : <><Sparkles className="h-4 w-4" /> Get My Report</>}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
