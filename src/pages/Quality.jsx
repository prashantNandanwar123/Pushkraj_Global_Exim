import { BadgeCheck, ClipboardCheck, FileCheck2, Microscope, ShieldCheck } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import CTASection from '../components/CTASection'

const qualityItems = [
  [ClipboardCheck, 'Requirement review', 'Understand agreed product specifications, quantity and buyer expectations.'],
  [Microscope, 'Inspection coordination', 'Discuss inspection and testing requirements where applicable to the product and transaction.'],
  [ShieldCheck, 'Quality communication', 'Keep quality expectations and agreed standards clear between relevant parties.'],
  [FileCheck2, 'Documentation', 'Share applicable product and compliance documentation when verified and available.'],
]

export default function Quality() {
  return <>
    <section className="page-hero"><div className="container-shell relative z-10"><p className="eyebrow">Quality & compliance</p><h1 className="page-title">Confidence through <span className="text-gold-300">clear standards.</span></h1><p className="mt-5 max-w-2xl text-base leading-8 text-white/70">A thoughtful approach to product requirements, inspection discussions and relevant documentation.</p></div></section>
    <section className="section-pad"><div className="container-shell">
      <SectionTitle eyebrow="Our approach" title="Quality starts with clear expectations." description="Quality processes and certifications depend on the product category and actual company capabilities. The information below is a framework and must be verified before publication." />
      <div className="mt-12 grid gap-5 md:grid-cols-2">{qualityItems.map(([Icon, title, desc]) => <div key={title} className="flex gap-5 rounded-2xl border border-slate-200 p-6"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600"><Icon size={24} /></span><div><h3 className="font-display text-lg font-extrabold text-navy-900">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-600">{desc}</p></div></div>)}</div>
    </div></section>
    <section className="bg-mist section-pad"><div className="container-shell"><div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 text-center shadow-sm sm:p-12"><BadgeCheck className="mx-auto text-gold-600" size={38} /><h2 className="mt-5 font-display text-2xl font-extrabold text-navy-900">Certifications & registrations</h2><p className="mt-3 text-sm leading-7 text-slate-600">Official certificates such as IEC, GST, FSSAI, APEDA or ISO should be displayed only if they apply to the business and valid copies have been provided by the client. No certification badges are published by default.</p></div></div></section>
    <CTASection title="Need compliance or quality information?" />
  </>
}
