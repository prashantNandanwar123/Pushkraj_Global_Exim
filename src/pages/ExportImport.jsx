import { Anchor, Boxes, FileCheck2, Globe2, Ship, Truck } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import CTASection from '../components/CTASection'

const services = [
  [Globe2, 'International sourcing', 'Discuss sourcing requirements, supplier coordination and product availability based on your needs.'],
  [Boxes, 'Product & packaging coordination', 'Align product specifications and packaging expectations with the agreed order requirements.'],
  [FileCheck2, 'Trade documentation coordination', 'Coordinate relevant trade paperwork and documentation requirements as applicable to the transaction.'],
  [Ship, 'Shipment coordination', 'Plan shipment-related communication and coordinate with relevant logistics partners.'],
  [Truck, 'Logistics communication', 'Keep stakeholders aligned on movement, milestones and delivery-related updates.'],
  [Anchor, 'Import & export discussions', 'Discuss your proposed trade requirements with the team to understand feasibility and next steps.'],
]

export default function ExportImport() {
  return <>
    <section className="page-hero"><div className="container-shell relative z-10"><p className="eyebrow">Trade capabilities</p><h1 className="page-title">Supporting your <span className="text-gold-300">trade journey.</span></h1><p className="mt-5 max-w-2xl text-base leading-8 text-white/70">Explore the areas of trade coordination you can discuss with Pushkraj Global Exim.</p></div></section>
    <section className="section-pad"><div className="container-shell">
      <SectionTitle eyebrow="Our services" title="Trade support, aligned to your requirements." description="The exact scope of services should be confirmed with the company before publishing commitments or service guarantees." />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map(([Icon, title, desc]) => <div key={title} className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-soft"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600"><Icon size={24} /></span><h3 className="mt-5 font-display text-lg font-extrabold text-navy-900">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{desc}</p></div>)}</div>
    </div></section>
    <section className="bg-mist section-pad"><div className="container-shell grid items-center gap-10 lg:grid-cols-2"><img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85" alt="International trade and business coordination" className="h-[390px] w-full rounded-3xl object-cover" /><div><SectionTitle eyebrow="Global trade" title="One conversation can start a new business connection." description="Tell us what you are looking to source, supply or move. Our team can review the details and discuss possible next steps." /></div></div></section>
    <CTASection title="Have an import or export requirement?" />
  </>
}
