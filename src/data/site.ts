/* Everything the business is likely to edit lives in this file. */

export const company = {
  name: 'MV Builders',
  tagline: 'Build Better. Live Better.',
  proprietor: 'V. Viswanathan',
  phones: ['9113872956', '7676007356'],
  /** Number that receives WhatsApp enquiries, with country code. */
  whatsapp: '919113872956',
  address: ['No. 46/2/4A, 14th Cross,', 'Puttenahalli, JP Nagar 7th Phase,', 'Near Brigade Millennium.'],
  mapQuery: '14th Cross, Puttenahalli, JP Nagar 7th Phase, Bengaluru, Karnataka',
  /** Add the page URLs here. Links without a URL are not clickable. */
  social: [
    { label: 'Instagram', url: '' },
    { label: 'Facebook', url: '' },
    { label: 'YouTube', url: '' },
  ],
}

/** Put the real figure in `value` and the counter starts animating. null shows a placeholder. */
export const stats: { label: string; value: number | null; suffix?: string }[] = [
  { label: 'Projects completed', value: null, suffix: '+' },
  { label: 'Happy clients', value: null, suffix: '+' },
  { label: 'Years of experience', value: null },
  { label: 'Construction excellence', value: null, suffix: '%' },
]

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
]

export const commitments = [
  'Quality Construction',
  'Strong Foundations',
  'Modern Architecture',
  'Professional Execution',
  'Customer Satisfaction',
  'Timely Project Delivery',
]

export type Service = { title: string; text: string; image: string; before?: string; alt: string; projectType: string }
export const services: Service[] = [
  { title: 'Residential Construction', text: 'Complete residential construction solutions, from foundation to finishing.', image: 'residential', alt: '3D visualisation of a two-storey villa at dusk', projectType: 'Residential construction' },
  { title: 'Commercial Construction', text: 'Professional construction solutions for commercial spaces and business establishments.', image: 'commercial', alt: '3D visualisation of a glass-fronted commercial building', projectType: 'Commercial construction' },
  { title: 'Building Contractors', text: 'Complete building contracting services with a focus on quality and execution.', image: 'construction', alt: '3D visualisation of a concrete frame under construction beside a tower crane', projectType: 'Building contract' },
  { title: 'Interior Design', text: 'Beautiful and functional interiors designed around your lifestyle.', image: 'interior', alt: '3D visualisation of a living room with a cove-lit false ceiling', projectType: 'Interior design' },
  { title: 'Painting Works', text: 'Professional interior and exterior painting solutions.', image: 'painting', alt: '3D visualisation of an apartment block partway through exterior painting', projectType: 'Painting' },
  { title: 'Renovation', text: 'Transform existing spaces with modern renovation and finishing solutions.', image: 'reno_new', before: 'reno_old', alt: '3D visualisation of a renovated two-storey house', projectType: 'Renovation' },
]

export const categories = [
  'Residential Buildings',
  'Completed Projects',
  'Construction Progress',
  'Interior Works',
  'Ceiling Designs',
  'Painting Works',
] as const
export type Category = (typeof categories)[number]

export type Project = {
  id: string
  title: string
  detail: string
  categories: Category[]
  w: number
  h: number
  /** true = shown with a "Design reference" label. Set to false once confirmed as MV Builders' own work. */
  reference?: boolean
}
export const projects: Project[] = [
  { id: 'two-storey-home', title: 'Two-storey home', detail: 'Painted exterior with an external staircase, balcony and parapet detailing.', categories: ['Residential Buildings', 'Completed Projects', 'Painting Works'], w: 576, h: 800 },
  { id: 'slab-reinforcement', title: 'Roof slab concreting', detail: 'Concrete going down over tied reinforcement, with electrical conduit already laid.', categories: ['Construction Progress', 'Residential Buildings'], w: 720, h: 1280 },
  { id: 'door-and-walls', title: 'Doors and wall painting', detail: 'Edges being cut in by hand around newly fitted printed doors.', categories: ['Painting Works', 'Interior Works'], w: 1280, h: 576 },
  { id: 'ceiling-medallion', title: 'Stepped medallion ceiling', detail: 'Layered false ceiling with a circular centre and downlight cut-outs.', categories: ['Ceiling Designs', 'Interior Works'], w: 576, h: 860, reference: true },
  { id: 'ceiling-petal', title: 'Four-petal false ceiling', detail: 'Gypsum board ceiling at the jointing stage, with a recessed tray and raised centre panels.', categories: ['Ceiling Designs', 'Interior Works', 'Construction Progress'], w: 576, h: 706, reference: true },
  { id: 'slab-detail', title: 'Reinforcement and conduit', detail: 'Close view of the bar spacing, binding wire and conduit junction before the pour.', categories: ['Construction Progress'], w: 720, h: 720 },
  { id: 'ceiling-star', title: 'Star-centre bedroom ceiling', detail: 'Recessed ceiling with a contrast star around the fan and coloured accent strips.', categories: ['Ceiling Designs', 'Painting Works', 'Interior Works'], w: 576, h: 426, reference: true },
]

/** Before/after slider. Swap both images for a real pair and clear `note` when one is available. */
export const comparison = {
  before: 'images/visuals/reno_old',
  after: 'images/visuals/reno_new',
  note: '3D illustration of a renovation, not a completed project.',
}

export const cityStops = [
  { title: 'Building the Future', text: 'A city is thousands of separate decisions about concrete, steel and light. Scroll to travel through one.', image: 'aerial' },
  { title: 'It starts as a frame', text: 'Columns, slabs and reinforcement. The part nobody sees later is the part that carries everything.', image: 'construction' },
  { title: 'Places to do business', text: 'Glazed frontages, wide spans and a ground floor that welcomes people in.', image: 'commercial' },
  { title: 'Homes, stacked', text: 'Apartment blocks need daylight and air on every floor, and a balcony worth standing on.', image: 'painting' },
  { title: 'And one that is yours', text: 'The same care, at the scale of a single family.', image: 'residential' },
]

export const steps = [
  { title: 'Consultation', text: "Understand the client's requirements.", icon: 'consult' },
  { title: 'Planning & Design', text: 'Prepare architectural concepts and project planning.', icon: 'plan' },
  { title: 'Foundation', text: 'Begin construction with a strong structural foundation.', icon: 'foundation' },
  { title: 'Construction', text: 'Execute the building work with quality materials and workmanship.', icon: 'frame' },
  { title: 'Finishing', text: 'Complete painting, interiors and finishing works.', icon: 'finish' },
  { title: 'Handover', text: 'Deliver the completed project to the customer.', icon: 'key' },
]

export const reasons = [
  { title: 'Quality Materials', icon: 'layers' },
  { title: 'Professional Workmanship', icon: 'hammer' },
  { title: 'Modern Construction Methods', icon: 'crane' },
  { title: 'Attention to Detail', icon: 'ruler' },
  { title: 'Customer-Focused Approach', icon: 'users' },
  { title: 'Reliable Project Execution', icon: 'check' },
] as const

/** Placeholders. Replace with genuine reviews, set `sample` to false and fill in `rating` (1-5). */
export const testimonials = [
  { name: 'Customer name', project: 'Residential construction', quote: 'This space is reserved for a review from a homeowner.', rating: 0, sample: true },
  { name: 'Customer name', project: 'Interior and ceiling work', quote: 'This space is reserved for a review of interior work.', rating: 0, sample: true },
  { name: 'Customer name', project: 'Painting and renovation', quote: 'This space is reserved for a review of a painting or renovation job.', rating: 0, sample: true },
]

export const budgets = ['Not decided yet', 'Under ₹5 lakh', '₹5 – 15 lakh', '₹15 – 40 lakh', '₹40 lakh – 1 crore', 'Above ₹1 crore']
