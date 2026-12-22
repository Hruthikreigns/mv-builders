import { useEffect, useRef } from 'react'
import { Phone } from 'lucide-react'
import { revealImage } from '../animations/gsapAnimations'
import { company } from '../data/site'
import { asset, visual } from '../lib/asset'
import Heading from './ui/Heading'
import Magnetic from './ui/Magnetic'

const CHEVRON = 'polygon(0 0, 86% 0, 100% 50%, 86% 100%, 0 100%)'

export default function OwnerSection() {
  const frame = useRef<HTMLDivElement>(null)
  useEffect(() => { if (frame.current) revealImage(frame.current) }, [])
  return (
    <section id="proprietor" tabIndex={-1} className="band bg-navy">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
        <div ref={frame} className="relative aspect-[5/6] w-full max-w-[34rem]">
          <div aria-hidden className="goldmetal absolute inset-0" style={{ clipPath: CHEVRON }} />
          <div className="absolute inset-0 right-[7px] overflow-hidden bg-midnight" style={{ clipPath: CHEVRON }}>
            <img {...visual('residential')} sizes="40vw" alt="" loading="lazy" className="absolute inset-0 size-full scale-125 object-cover opacity-90 blur-[5px]" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(8_11_18/.9),rgb(8_11_18/.15)_45%)]" />
            <img src={asset('images/proprietor.webp')} width={743} height={900} loading="lazy" alt="V. Viswanathan, proprietor of MV Builders" className="absolute bottom-0 left-0 w-[96%]" />
          </div>
        </div>
        <div>
          <Heading lines={[company.proprietor]} />
          <p className="mt-3 text-xl text-gold">Proprietor, MV Builders</p>
          <blockquote className="mt-10 max-w-[30ch] text-[clamp(1.4rem,2.3vw,2.05rem)] font-medium leading-[1.4]">
            “Every great structure begins with a vision. At MV Builders, our mission is to turn that vision into a beautiful, durable and meaningful space.”
          </blockquote>
          <Magnetic className="mt-11"><a href={`tel:+91${company.phones[0]}`} className="btn btn-gold"><Phone size={18} />Call {company.phones[0]}</a></Magnetic>
        </div>
      </div>
    </section>
  )
}
