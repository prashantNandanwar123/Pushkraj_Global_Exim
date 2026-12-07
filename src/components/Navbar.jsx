import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { company, navigation } from '../data/companyData'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="container-shell flex h-[78px] items-center justify-between">
        <Link to="/" onClick={close} className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 font-display text-lg font-extrabold text-gold-300">P</span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-extrabold tracking-wide text-navy-900 sm:text-base">{company.name}</span>
            <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.25em] text-gold-600">Global Trade • Exim</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'} className={({ isActive }) => `text-sm font-semibold transition ${isActive ? 'text-gold-600' : 'text-slate-600 hover:text-navy-900'}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="btn-primary hidden lg:inline-flex">Get a Quote <ArrowUpRight size={16} /></Link>
        <button onClick={() => setOpen(!open)} aria-label="Toggle navigation" className="rounded-lg border border-slate-200 p-2 text-navy-900 lg:hidden">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg lg:hidden">
          <div className="container-shell flex flex-col gap-1">
            {navigation.map((item) => (
              <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={close} className={({ isActive }) => `rounded-lg px-3 py-3 text-sm font-semibold ${isActive ? 'bg-mist text-gold-600' : 'text-slate-700'}`}>
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" onClick={close} className="btn-primary mt-2 justify-center">Get a Quote <ArrowUpRight size={16} /></Link>
          </div>
        </nav>
      )}
    </header>
  )
}
