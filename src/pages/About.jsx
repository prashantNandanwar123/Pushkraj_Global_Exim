import { motion } from 'framer-motion'
import { Eye, Flag, HeartHandshake, ShieldCheck } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import CTASection from '../components/CTASection'
import { company } from '../data/companyData'

const values = [
  [ShieldCheck, 'Quality mindset', 'Pay attention to requirements, specifications and agreed expectations.'],
  [HeartHandshake, 'Trust & transparency', 'Build relationships through clear and professional communication.'],
  [Flag, 'Responsibility', 'Coordinate business details carefully and communicate openly.'],
  [Eye, 'Long-term vision', 'Work towards lasting relationships with customers and partners.'],
]

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container-shell relative z-10">
          <p className="eyebrow">About the company</p>
          <h1 className="page-title">Built around relationships. <span className="text-gold-300">Focused on trade.</span></h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">Get to know {company.name} and our approach to creating dependable business connections.</p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-2">
          <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1100&q=85" alt="Business partners discussing a project" className="h-[430px] w-full rounded-3xl object-cover" />
          <div>
            <SectionTitle eyebrow="Company overview" title="A professional partner for your trade requirements." description={company.description} />
            <p className="mt-5 text-sm leading-7 text-slate-600">We believe strong trade relationships begin with understanding. Our approach is centred on listening to requirements, aligning expectations and maintaining clear communication throughout the business process.</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">Company history, leadership details, establishment year and operating markets can be added here after the client verifies the information.</p>
          </div>
        </div>
      </section>
      <section className="bg-mist section-pad">
        <div className="container-shell">
          <SectionTitle centered eyebrow="Our values" title="Principles that guide our work" description="The values we aim to bring to every business conversation and partnership." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([Icon, title, desc], i) => <motion.div key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }} className="rounded-2xl bg-white p-6 shadow-sm">
              <Icon className="text-gold-600" size={28} />
              <h3 className="mt-5 font-display text-lg font-extrabold text-navy-900">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
            </motion.div>)}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}
