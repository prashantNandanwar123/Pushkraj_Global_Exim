import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, PackageSearch, Search } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import CTASection from '../components/CTASection'
import { products } from '../data/products'

export default function Products() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean))]
  const filtered = useMemo(() => products.filter(p => (category === 'All' || p.category === category) && `${p.name} ${p.summary} ${p.category}`.toLowerCase().includes(query.toLowerCase())), [query, category])
  return (
    <>
      <section className="page-hero"><div className="container-shell relative z-10"><p className="eyebrow">Product catalogue</p><h1 className="page-title">Products for <span className="text-gold-300">business needs.</span></h1><p className="mt-5 max-w-2xl text-base leading-8 text-white/70">Explore the product range offered by Pushkraj Global Exim. Product information will be updated as details are confirmed.</p></div></section>
      <section className="section-pad"><div className="container-shell">
        <SectionTitle eyebrow="Our offerings" title="Explore our product range" description="Search and filter the catalogue to find relevant products." />
        <div className="mt-8 flex flex-col gap-4 md:flex-row">
          <label className="relative flex-1"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." className="form-input pl-11" /></label>
          {products.length > 0 && <select value={category} onChange={e => setCategory(e.target.value)} className="form-input md:max-w-xs">{categories.map(c => <option key={c}>{c}</option>)}</select>}
        </div>
        {filtered.length ? <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(p => <article key={p.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-soft">
            <img src={p.image} alt={p.name} className="h-56 w-full object-cover" />
            <div className="p-5"><p className="text-xs font-bold uppercase tracking-wider text-gold-600">{p.category}</p><h2 className="mt-2 font-display text-xl font-extrabold text-navy-900">{p.name}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{p.summary}</p><Link to={`/products/${p.id}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-600">View details <ArrowUpRight size={16} /></Link></div>
          </article>)}
        </div> : <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-mist px-6 py-16 text-center">
          <PackageSearch className="mx-auto text-gold-600" size={38} />
          <h2 className="mt-5 font-display text-2xl font-extrabold text-navy-900">{products.length ? 'No matching products found' : 'Product details are being collected'}</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">{products.length ? 'Try a different search term or category.' : 'The company product list has not yet been supplied. Add verified product information to src/data/products.js to populate this catalogue.'}</p>
          <Link to="/contact" className="btn-primary mt-6">Ask a question <ArrowUpRight size={16} /></Link>
        </div>}
      </div></section>
      <CTASection title="Need product details or a bulk quotation?" />
    </>
  )
}
