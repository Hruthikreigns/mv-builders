import { Star } from 'lucide-react'
import { testimonials } from '../data/site'
import Heading from './ui/Heading'

export default function Testimonials() {
  const allSample = testimonials.every((t) => t.sample)
  return (
    <section id="reviews" tabIndex={-1} className="band bg-midnight">
      <div className="wrap">
        <div className="grid items-end gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Heading lines={['What customers say']} />
          {allSample && <p className="max-w-[48ch] text-lg text-steel lg:pb-2">Reviews are being collected. The cards below are placeholders.</p>}
        </div>
        <ul className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={i} className={`glass flex flex-col p-8 lg:p-10 ${i === 1 ? 'lg:mt-14' : i === 2 ? 'lg:mt-28' : ''}`}>
              <div className="flex gap-1.5" role="img" aria-label={t.rating ? `${t.rating} out of 5 stars` : 'No rating yet'}>
                {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={22} strokeWidth={1.5} className={n <= t.rating ? 'fill-gold text-gold' : 'text-white/35'} />)}
              </div>
              <p className={`mt-7 text-xl leading-relaxed ${t.sample ? 'text-white/60' : ''}`}>{t.quote}</p>
              <p className="mt-auto pt-10 font-semibold">{t.name}</p>
              <p className="text-steel">{t.project}</p>
              {t.sample && <p className="mt-4 text-sm text-gold">Placeholder</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
