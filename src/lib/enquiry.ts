import { company } from '../data/site'

export type Enquiry = { name: string; phone: string; email: string; type: string; location: string; budget: string; description: string }
export const emptyEnquiry: Enquiry = { name: '', phone: '', email: '', type: '', location: '', budget: '', description: '' }

export function validate(e: Enquiry) {
  const err: Partial<Record<keyof Enquiry, string>> = {}
  if (e.name.trim().length < 2) err.name = 'Enter your name.'
  const digits = e.phone.replace(/\D/g, '').replace(/^(0|91)(?=\d{10}$)/, '')
  if (!/^[6-9]\d{9}$/.test(digits)) err.phone = 'Enter a 10-digit mobile number.'
  if (e.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim())) err.email = 'Check the email address, for example name@example.com.'
  if (!e.type) err.type = 'Choose a project type.'
  if (e.location.trim().length < 2) err.location = 'Enter the area or town of the site.'
  if (e.description.trim().length < 10) err.description = 'Add a sentence or two about the work.'
  return err
}

export const whatsappLink = (text = 'Hello MV Builders, I would like to discuss a project.') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`

export const enquiryText = (e: Enquiry) =>
  [
    'Hello MV Builders, I would like a free consultation.',
    `Name: ${e.name}`,
    `Phone: ${e.phone}`,
    e.email && `Email: ${e.email}`,
    `Project type: ${e.type}`,
    `Location: ${e.location}`,
    e.budget && `Budget: ${e.budget}`,
    `Details: ${e.description}`,
  ].filter(Boolean).join('\n')

export async function sendEnquiry(e: Enquiry): Promise<'sent' | 'whatsapp'> {
  const url = import.meta.env.VITE_FORM_ENDPOINT
  if (!url) return 'whatsapp'
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(e),
  })
  if (!res.ok) throw new Error(`Enquiry failed: ${res.status}`)
  return 'sent'
}
