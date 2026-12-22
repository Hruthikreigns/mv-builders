import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert, CircleCheck, LoaderCircle, MapPin, MessageCircle, Phone } from 'lucide-react'
import { budgets, company, services } from '../data/site'
import { emptyEnquiry, enquiryText, sendEnquiry, validate, whatsappLink, type Enquiry } from '../lib/enquiry'
import Heading from './ui/Heading'
import Magnetic from './ui/Magnetic'

const DRAFT = 'mv-enquiry-draft'
const readDraft = (): Enquiry => {
  try { return { ...emptyEnquiry, ...JSON.parse(sessionStorage.getItem(DRAFT) ?? '{}') } } catch { return emptyEnquiry }
}

export default function Contact() {
  return (
    <section id="contact" tabIndex={-1} className="band bg-navy">
      <div className="wrap grid gap-16 lg:grid-cols-[1fr_1.25fr] lg:gap-24">
        <div>
          <Heading lines={['Tell us what', 'you want to build']} />
          <p className="mt-6 max-w-[46ch] text-lg text-steel">Call, send a message on WhatsApp, or fill in the form. The first consultation is free.</p>
          <ul className="mt-10 grid gap-1">
            {company.phones.map((p) => (
              <li key={p}><a href={`tel:+91${p}`} className="display group inline-flex items-center gap-4 py-2 text-[clamp(1.6rem,2.7vw,2.4rem)] tabular-nums transition-colors hover:text-gold"><Phone size={24} className="text-gold" />{p}</a></li>
            ))}
          </ul>
          <Magnetic className="mt-6"><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-glass"><MessageCircle size={19} />Enquire on WhatsApp</a></Magnetic>
          <address className="mt-12 not-italic leading-relaxed">
            <strong className="block">{company.name}</strong>
            <span className="text-steel">Proprietor: {company.proprietor}</span>
            {company.address.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
          <Map />
        </div>
        <EnquiryForm />
      </div>
    </section>
  )
}

/** Google's map loads only when asked for, so it costs nothing on first view and needs no API key. */
function Map() {
  const [show, setShow] = useState(false)
  const q = encodeURIComponent(company.mapQuery)
  const link = `https://www.google.com/maps/search/?api=1&query=${q}`
  const canEmbed = !import.meta.env.VITE_PREVIEW
  return (
    <div className="mt-6">
      {show && <iframe title="Map showing Puttenahalli, JP Nagar 7th Phase" src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mb-4 h-80 w-full border-0" />}
      <div className="flex flex-wrap gap-x-7">
        {canEmbed && !show && <button type="button" onClick={() => setShow(true)} className="flex min-h-12 cursor-pointer items-center gap-2 font-semibold text-gold underline decoration-gold/40 underline-offset-[6px] hover:decoration-gold"><MapPin size={18} />Show the map</button>}
        <a href={link} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-2 font-semibold text-gold underline decoration-gold/40 underline-offset-[6px] hover:decoration-gold">Open in Google Maps</a>
      </div>
    </div>
  )
}

type Status = 'idle' | 'sending' | 'sent' | 'whatsapp' | 'error'

function EnquiryForm() {
  const [data, setData] = useState(readDraft)
  const [errors, setErrors] = useState<Partial<Record<keyof Enquiry, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const form = useRef<HTMLFormElement>(null)
  const result = useRef<HTMLDivElement>(null)

  useEffect(() => { try { sessionStorage.setItem(DRAFT, JSON.stringify(data)) } catch { /* storage is optional */ } }, [data])
  useEffect(() => {
    const pick = (e: Event) => { setStatus('idle'); setData((d) => ({ ...d, type: (e as CustomEvent<string>).detail })) }
    addEventListener('mv:enquire', pick)
    return () => removeEventListener('mv:enquire', pick)
  }, [])
  useEffect(() => { if (status === 'sent' || status === 'whatsapp') result.current?.focus() }, [status])

  const set = (k: keyof Enquiry) => (v: string) => {
    setData((d) => ({ ...d, [k]: v }))
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }))
  }
  const check = (k: keyof Enquiry) => () => { if (data[k]) setErrors((e) => ({ ...e, [k]: validate(data)[k] })) }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const err = validate(data)
    setErrors(err)
    const first = Object.keys(err)[0]
    if (first) { form.current?.querySelector<HTMLElement>(`[name=${first}]`)?.focus(); return }
    setStatus('sending')
    try {
      const how = await sendEnquiry(data)
      setStatus(how)
      if (how === 'sent') setData(emptyEnquiry)
    } catch { setStatus('error') }
  }

  const f = (k: keyof Enquiry) => ({ id: `f-${k}`, name: k, value: data[k], 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined, onBlur: check(k), className: 'field' })
  const done = status === 'sent' || status === 'whatsapp'
  return (
    <div className="glass relative p-6 sm:p-10 lg:p-12">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div key="done" ref={result} tabIndex={-1} role="status" className="grid min-h-[30rem] content-center justify-items-start gap-5 outline-none" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <CircleCheck size={52} strokeWidth={1.4} className="text-gold" />
            {status === 'sent' ? <>
              <h3 className="display h3">Your request has been sent</h3>
              <p className="max-w-[46ch] text-white/85">We will call you on the number you gave. If it is urgent, call {company.phones[0]}.</p>
              <button type="button" className="btn btn-glass" onClick={() => setStatus('idle')}>Send another request</button>
            </> : <>
              <h3 className="display h3">One more tap to send it</h3>
              <p className="max-w-[46ch] text-white/85">Your details are ready as a WhatsApp message to MV Builders. Open it and press send.</p>
              <a className="btn btn-gold" href={whatsappLink(enquiryText(data))} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} />Open WhatsApp</a>
              <button type="button" className="min-h-11 cursor-pointer text-steel underline underline-offset-4 hover:text-white" onClick={() => setStatus('idle')}>Change my details</button>
            </>}
          </motion.div>
        ) : (
          <motion.form key="form" ref={form} noValidate onSubmit={submit} className="grid gap-x-6 gap-y-5 sm:grid-cols-2" exit={{ opacity: 0 }} aria-label="Project enquiry">
            <Field k="name" label="Name" error={errors.name}><input {...f('name')} autoComplete="name" onChange={(e) => set('name')(e.target.value)} /></Field>
            <Field k="phone" label="Phone number" error={errors.phone}><input {...f('phone')} type="tel" inputMode="tel" autoComplete="tel" onChange={(e) => set('phone')(e.target.value)} /></Field>
            <Field k="email" label="Email" optional error={errors.email}><input {...f('email')} type="email" autoComplete="email" onChange={(e) => set('email')(e.target.value)} /></Field>
            <Field k="type" label="Project type" error={errors.type}>
              <select {...f('type')} onChange={(e) => set('type')(e.target.value)}><option value="" disabled>Choose one</option>{services.map((s) => <option key={s.title}>{s.projectType}</option>)}<option>Something else</option></select>
            </Field>
            <Field k="location" label="Location" error={errors.location}><input {...f('location')} autoComplete="address-level2" onChange={(e) => set('location')(e.target.value)} /></Field>
            <Field k="budget" label="Approximate budget" optional error={errors.budget}>
              <select {...f('budget')} onChange={(e) => set('budget')(e.target.value)}><option value="">Choose a range</option>{budgets.map((b) => <option key={b}>{b}</option>)}</select>
            </Field>
            <Field k="description" label="Project description" error={errors.description} wide><textarea {...f('description')} rows={5} onChange={(e) => set('description')(e.target.value)} /></Field>
            <div className="mt-2 sm:col-span-2">
              {status === 'error' && <p role="alert" className="mb-5 flex gap-3 text-[#ffb3a4]"><CircleAlert className="mt-0.5 shrink-0" size={20} /><span>The request did not go through. Your details are still here: try again, or <a className="underline" href={whatsappLink(enquiryText(data))} target="_blank" rel="noopener noreferrer">send them on WhatsApp</a>.</span></p>}
              <button type="submit" disabled={status === 'sending'} className="btn btn-gold w-full disabled:cursor-wait disabled:opacity-80 sm:w-auto">
                {status === 'sending' ? <><LoaderCircle className="animate-spin" size={19} />Sending</> : 'Request a free consultation'}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

function Field({ k, label, error, optional, wide, children }: { k: string; label: string; error?: string; optional?: boolean; wide?: boolean; children: ReactNode }) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={`f-${k}`} className="mb-1.5 block font-medium">{label}{optional && <span className="font-normal text-steel"> (optional)</span>}</label>
      {children}
      {error && <p id={`e-${k}`} className="mt-1.5 text-[0.95rem] text-[#ffb3a4]">{error}</p>}
    </div>
  )
}
