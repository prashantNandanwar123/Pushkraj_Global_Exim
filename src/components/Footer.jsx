import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { company, navigation } from '../data/companyData'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-navy-950 text-white">
      <div className="container-shell grid gap-12 py-16 md:grid-cols-[1.3fr_.7fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500 font-display text-lg font-extrabold text-navy-950">P</span>
            <span className="font-display text-lg font-extrabold">{company.name}</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">{company.description}</p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-300 hover:text-white">Start a conversation <ArrowUpRight size={16} /></Link>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider">Quick links</h3>
          <ul className="mt-5 space-y-3">
            {navigation.map((item) => <li key={item.path}><Link className="text-sm text-white/60 transition hover:text-gold-300" to={item.path}>{item.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider">Contact information</h3>
          <div className="mt-5 space-y-4 text-sm text-white/60">
            {company.email ? <a className="flex items-center gap-3 hover:text-white" href={`mailto:${company.email}`}><Mail size={17} className="text-gold-300" />{company.email}</a> : <p className="flex items-center gap-3"><Mail size={17} className="text-gold-300" />Business email to be added</p>}
            {company.phone ? <a className="flex items-center gap-3 hover:text-white" href={`tel:${company.phone}`}><Phone size={17} className="text-gold-300" />{company.phone}</a> : <p className="flex items-center gap-3"><Phone size={17} className="text-gold-300" />Business phone to be added</p>}
            {company.address ? <p className="flex items-start gap-3"><MapPin size={17} className="mt-1 shrink-0 text-gold-300" />{company.address}</p> : <p className="flex items-start gap-3"><MapPin size={17} className="mt-1 shrink-0 text-gold-300" />Business address to be added</p>}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col justify-between gap-3 py-5 text-xs text-white/45 sm:flex-row">
          <p>© {year} {company.name}. All rights reserved.</p>
          <p>International Trade • Sourcing • Business Connections</p>
        </div>
      </div>
    </footer>
  )
}
