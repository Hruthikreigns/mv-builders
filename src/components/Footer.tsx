import type { MouseEvent } from 'react'
import { goTo } from '../animations/gsapAnimations'
import { company } from '../data/site'
import Logo from './ui/Logo'

const pages = [['home', 'Home'], ['about', 'About'], ['services', 'Services'], ['projects', 'Projects'], ['contact', 'Contact']]
const work = [['services', 'Construction'], ['services', 'Interiors'], ['services', 'Painting'], ['services', 'Renovation']]

export default function Footer() {
  const go = (id: string) => (e: MouseEvent) => { e.preventDefault(); goTo(id) }
  const list = (title: string, items: string[][]) => (
    <nav aria-label={title}>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-3">{items.map(([id, l]) => <li key={l}><a href={`#${id}`} onClick={go(id)} className="inline-block py-1.5 text-steel transition-colors hover:text-gold">{l}</a></li>)}</ul>
    </nav>
  )
  return (
    <footer className="bg-midnight pb-28 lg:pb-12">
      <div aria-hidden className="sheen h-[3px] bg-[linear-gradient(90deg,#3a2f1a,#d6ad60_30%,#fff1cf_50%,#d6ad60_70%,#3a2f1a)]" />
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-12 pt-20 lg:grid-cols-[2fr_1fr_1fr_1.2fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo className="h-20" />
          <p className="display mt-7 max-w-[14ch] text-[1.7rem]">Build Better. Live Better.</p>
        </div>
        {list('Pages', pages)}
        {list('Our work', work)}
        <div>
          <h2 className="font-semibold">Contact</h2>
          <ul className="mt-3 tabular-nums">{company.phones.map((p) => <li key={p}><a href={`tel:+91${p}`} className="inline-block py-1.5 text-steel transition-colors hover:text-gold">{p}</a></li>)}</ul>
          <p className="mt-2 text-steel">Puttenahalli, JP Nagar 7th Phase</p>
        </div>
        <div>
          <h2 className="font-semibold">Follow</h2>
          <ul className="mt-3">
            {company.social.map((s) => <li key={s.label} className="py-1.5 text-steel">{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">{s.label}</a> : <>{s.label} <span className="text-sm">(link to be added)</span></>}</li>)}
          </ul>
        </div>
      </div>
      <p className="wrap mt-16 text-[0.95rem] text-steel">© {new Date().getFullYear()} {company.name}</p>
    </footer>
  )
}
