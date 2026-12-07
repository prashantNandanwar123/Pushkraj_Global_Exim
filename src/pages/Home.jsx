import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Globe2, Handshake, ShieldCheck, Truck, PackageCheck, ClipboardCheck, MessageSquareText, Ship } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import CTASection from '../components/CTASection'
import { company } from '../data/companyData'
import { tradeHighlights, tradeSteps } from '../data/siteContent'
import { products } from '../data/products'

const iconMap = { shield: ShieldCheck, globe: Globe2, truck: Truck, handshake: Handshake }
const heroImage = 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=2200&q=85'

export default function Home() {
  return (
    <>
      <section className="relative isolate min-h-[650px] overflow-hidden bg-navy-950">
        <img src={heroImage} alt="Cargo containers at an international shipping port" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/35" />
        <div className="container-shell grid min-h-[650px] items-center py-20">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold-300/35 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-300 backdrop-blur">
              <Globe2 size={15} /> International Trade & Business Connections
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Connecting Global Markets Through <span className="text-gold-300">Quality Trade.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">{company.description}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/products" className="btn-gold">Explore Our Products <ArrowUpRight size={17} /></Link>
              <Link to="/contact" className="btn-outline-light">Request a Quote <ArrowRight size={17} /></Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm text-white/65">
              <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-gold-300" /> Quality-minded approach</span>
              <span className="flex items-center gap-2"><Handshake size={17} className="text-gold-300" /> Business partnerships</span>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 right-0 hidden w-[28%] border-l border-t border-white/15 bg-white/5 p-7 backdrop-blur-md xl:block">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Our approach</p>
          <p className="mt-3 font-display text-xl font-bold text-white">Clear communication. Dependable coordination.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-end">
            <SectionTitle eyebrow="Who we are" title="Trade connections built on trust and clarity." description="We aim to make business interactions straightforward — understanding requirements, coordinating details and keeping communication at the centre of every relationship." />
            <div className="grid gap-4 sm:grid-cols-2">
              {tradeHighlights.map((item, i) => {
                const Icon = iconMap[item.icon] || Globe2
                return <motion.div key={item.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-soft">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600"><Icon size={22} /></span>
                  <h3 className="mt-4 font-display text-base font-extrabold text-navy-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                </motion.div>
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist section-pad">
        <div className="container-shell grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1100&q=85" alt="Organised logistics warehouse" className="h-[420px] w-full rounded-3xl object-cover shadow-soft" />
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-white p-5 shadow-soft sm:block">
              <p className="font-display text-2xl font-extrabold text-navy-900">Global</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Business outlook</p>
            </div>
          </div>
          <div>
            <SectionTitle eyebrow="About Pushkraj Global Exim" title="A business-minded approach to international trade." description="Our focus is to understand what buyers and suppliers need, coordinate requirements carefully and build long-term professional relationships. Learn more about our business approach and values." />
            <ul className="mt-7 space-y-4 text-sm text-slate-700">
              {['Requirement-focused discussions', 'Transparent business communication', 'Coordination around agreed specifications'].map(x => <li key={x} className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-gold-500" />{x}</li>)}
            </ul>
            <Link to="/about" className="btn-primary mt-8">Discover Our Company <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionTitle eyebrow="Product catalogue" title="Explore our product range." description="Product categories and specifications will be published here after confirmation from the company." />
            <Link to="/products" className="inline-flex items-center gap-2 text-sm font-bold text-gold-600 hover:text-navy-900">View catalogue <ArrowUpRight size={16} /></Link>
          </div>
          {products.length ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.slice(0, 3).map(p => <Link key={p.id} to={`/products/${p.id}`} className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-soft"><img src={p.image} alt={p.name} className="h-56 w-full object-cover" /><div className="p-5"><p className="text-xs font-bold uppercase tracking-wider text-gold-600">{p.category}</p><h3 className="mt-2 font-display text-xl font-extrabold text-navy-900">{p.name}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{p.summary}</p></div></Link>)}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-mist px-6 py-14 text-center">
              <PackageCheck className="mx-auto text-gold-600" size={34} />
              <h3 className="mt-4 font-display text-xl font-extrabold text-navy-900">Product catalogue coming soon</h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-600">The product range will be added once the company confirms its products, descriptions and images.</p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-600">Enquire about our offerings <ArrowRight size={16} /></Link>
            </div>
          )}
        </div>
      </section>

      <section className="bg-navy-900 section-pad">
        <div className="container-shell">
          <SectionTitle eyebrow="How we work" title="A clear process from enquiry to shipment." description="A structured workflow helps keep requirements, commercial discussions and coordination aligned." light />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tradeSteps.map(([num, title, desc]) => <div key={num} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <span className="font-display text-sm font-extrabold text-gold-300">{num}</span>
              <h3 className="mt-4 font-display text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/60">{desc}</p>
            </div>)}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}
