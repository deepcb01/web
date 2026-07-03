import { Star } from 'lucide-react';

const reviews = [
  { name: 'Priya Sharma', business: 'Glow & Grace Salon', text: 'Professional, fast, and genuinely invested in our success.', img: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { name: 'Rahul Verma', business: 'Saffron Kitchen', text: 'Best website investment we have made. Enquiries doubled.', img: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { name: 'Dr. Ananya Das', business: 'CareWell Clinic', text: 'Patients find us easily now. Highly recommend Veloqtech.', img: 'https://images.pexels.com/photos/540720/pexels-photo-540720.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { name: 'Vikram Singh', business: 'IronCore Fitness', text: 'Modern, bold, and fast. Membership sign-ups went up.', img: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
];

export default function GoogleReviews() {
  return (
    <section className="py-16 bg-white">
      <div className="container-x">
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          <div className="lg:w-1/3 reveal">
            <span className="eyebrow">Google Reviews</span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold text-primary-900 text-balance">
              Trusted by Businesses
            </h2>
            <div className="mt-6 flex items-center gap-4 rounded-2xl border border-primary-100 bg-primary-50/50 p-5">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-white shadow-card">
                <span className="font-heading text-xl font-extrabold text-[#4285F4]">G</span>
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                  ))}
                </div>
                <div className="mt-1 text-2xl font-extrabold text-primary-900">4.9 / 5</div>
                <div className="text-sm text-primary-500">Based on 48 reviews</div>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-4">
            {reviews.map((r, i) => (
              <div key={r.name} className="reveal card p-5" data-delay={i * 70}>
                <div className="flex items-center gap-3">
                  <img src={r.img} alt={r.name} loading="lazy" className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <div className="text-sm font-bold text-primary-900">{r.name}</div>
                    <div className="text-xs text-primary-500">{r.business}</div>
                  </div>
                </div>
                <div className="mt-3 flex">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-warning text-warning" />
                  ))}
                </div>
                <p className="mt-2 text-sm text-primary-600 leading-relaxed">"{r.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
