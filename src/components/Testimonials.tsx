import { useEffect, useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    business: 'Glow & Grace Salon',
    rating: 5,
    review: 'Our new website brought in more booking enquiries in the first month than we had all last quarter. The design feels premium and exactly matches our brand.',
    project: 'Salon Website with Booking',
    img: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
  },
  {
    name: 'Rahul Verma',
    business: 'Saffron Kitchen',
    rating: 5,
    review: 'Reservation requests doubled within weeks of launch. Veloqtech understood our restaurant and built something that actually feels like us.',
    project: 'Restaurant Website',
    img: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
  },
  {
    name: 'Dr. Ananya Das',
    business: 'CareWell Clinic',
    rating: 5,
    review: 'Patients now find us easily on Google and book appointments online. The team was professional, responsive, and genuinely cared about the outcome.',
    project: 'Clinic Website',
    img: 'https://images.pexels.com/photos/540720/pexels-photo-540720.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
  },
  {
    name: 'Vikram Singh',
    business: 'IronCore Fitness',
    rating: 5,
    review: 'Membership sign-ups went up noticeably. The website is fast, bold, and makes joining simple. Exactly what a modern gym needs.',
    project: 'Gym Website',
    img: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop',
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((p) => (p + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, n]);

  const prev = () => setI((p) => (p - 1 + n) % n);
  const next = () => setI((p) => (p + 1) % n);

  return (
    <section className="section-pad bg-primary-50/40">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow reveal">Testimonials</span>
          <h2 className="reveal mt-4 font-heading text-section font-extrabold text-primary-900 text-balance" data-delay="60">
            What Our Clients Say
          </h2>
          <p className="reveal mt-4 text-lg text-primary-600 text-pretty" data-delay="120">
            Our goal is simple: deliver websites that clients are proud to share.
          </p>
        </div>

        <div
          className="reveal mt-12 max-w-3xl mx-auto"
          data-delay="160"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative rounded-xl3 border border-primary-200 bg-white shadow-lift p-8 sm:p-10">
            <Quote className="absolute top-6 right-6 h-10 w-10 text-primary-100" />
            <div className="flex items-center gap-1">
              {Array.from({ length: testimonials[i].rating }).map((_, s) => (
                <Star key={s} className="h-4 w-4 fill-warning text-warning" />
              ))}
            </div>
            <p className="mt-5 text-lg sm:text-xl text-primary-800 leading-relaxed font-medium text-pretty">
              "{testimonials[i].review}"
            </p>
            <div className="mt-7 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={testimonials[i].img}
                  alt={testimonials[i].name}
                  loading="lazy"
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-heading font-bold text-primary-900">{testimonials[i].name}</div>
                  <div className="text-sm text-primary-500">{testimonials[i].business}</div>
                </div>
              </div>
              <span className="hidden sm:inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-600">
                {testimonials[i].project}
              </span>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-1.5">
                {testimonials.map((_, d) => (
                  <button
                    key={d}
                    onClick={() => setI(d)}
                    aria-label={`Go to testimonial ${d + 1}`}
                    className={[
                      'h-1.5 rounded-full transition-all duration-300',
                      d === i ? 'w-7 bg-secondary' : 'w-3 bg-primary-200 hover:bg-primary-300',
                    ].join(' ')}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={prev} aria-label="Previous" className="grid h-9 w-9 place-items-center rounded-full border border-primary-200 text-primary-700 hover:bg-primary-50 transition-colors">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button onClick={next} aria-label="Next" className="grid h-9 w-9 place-items-center rounded-full border border-primary-200 text-primary-700 hover:bg-primary-50 transition-colors">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
