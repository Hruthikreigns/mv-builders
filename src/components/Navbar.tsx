import { useEffect, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'
import { goTo, lockScroll } from '../animations/gsapAnimations'
import { company, nav } from '../data/site'
import Logo from './ui/Logo'

export default function Navbar() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setSolid(scrollY > innerHeight * 0.7)
      const line = innerHeight * 0.4
      let now = 'home'
      for (const { id } of nav) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line) now = id
      setCurrent(now)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!open) return
    lockScroll(true)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => { lockScroll(false); removeEventListener('keydown', esc) }
  }, [open])

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => goTo(id))
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`transition-[background-color,backdrop-filter] duration-500 ${solid && !open ? 'bg-midnight/95 backdrop-blur-xl' : ''}`}>
        <div className="wrap flex h-[4.75rem] items-center justify-between">
          <a href="#home" onClick={go('home')} aria-label="MV Builders, home"><Logo className="h-12" /></a>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.slice(1).map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} aria-current={current === n.id || undefined}
                className="relative px-4 py-3 text-[0.98rem] font-medium text-white/85 transition-colors hover:text-white aria-[current]:text-white">
                {n.label}
                {current === n.id && <motion.span layoutId="nav" className="goldmetal absolute inset-x-4 bottom-1.5 h-[2px]" />}
              </a>
            ))}
            <a href={`tel:+91${company.phones[0]}`} className="btn btn-glass ml-4 !min-h-11 !pl-5 !pr-8"><Phone size={17} />{company.phones[0]}</a>
          </nav>
          <button type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} className="-mr-3 grid size-12 cursor-pointer place-items-center lg:hidden">
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="menu" className="fixed inset-0 -z-10 overflow-y-auto bg-navy pb-10 pt-28 lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}>
            <nav aria-label="Menu" className="wrap grid gap-1">
              {nav.map((n, i) => (
                <motion.a key={n.id} href={`#${n.id}`} onClick={go(n.id)} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.16 + i * 0.05 }}
                  className="display py-2.5 text-[2rem]" aria-current={current === n.id || undefined}>{n.label}</motion.a>
              ))}
              <a href={`tel:+91${company.phones[0]}`} className="btn btn-gold mt-8 justify-self-start"><Phone size={18} />Call {company.phones[0]}</a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
