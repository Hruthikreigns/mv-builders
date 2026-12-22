import { useEffect, useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { company } from '../data/site'
import { whatsappLink } from '../lib/enquiry'

/** Phones only: call and WhatsApp stay within thumb reach, except while the contact section is on screen. */
export default function QuickBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => {
      const c = document.getElementById('contact')?.getBoundingClientRect()
      setShow(scrollY > innerHeight * 0.8 && !(c && c.top < innerHeight && c.bottom > innerHeight * 0.4))
    }
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <div inert={!show} className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 pb-[env(safe-area-inset-bottom)] transition-transform duration-500 md:hidden ${show ? '' : 'translate-y-full'}`}>
      <a href={`tel:+91${company.phones[0]}`} className="goldmetal flex min-h-14 items-center justify-center gap-2.5 font-semibold text-midnight"><Phone size={19} />Call</a>
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center gap-2.5 bg-navy font-semibold"><MessageCircle size={19} />WhatsApp</a>
    </div>
  )
}
