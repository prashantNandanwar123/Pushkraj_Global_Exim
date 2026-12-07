import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { products } from '../data/products'
import CTASection from '../components/CTASection'
import NotFound from './NotFound'

export default function ProductDetails() {
  const { slug } = useParams()
  const product = products.find(p => p.id === slug)
  if (!product) return <NotFound />
  return <>
    <section className="page-hero"><div className="container-shell relative z-10"><Link to="/products" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-gold-300"><ArrowLeft size={16} /> Back to products</Link><p className="eyebrow">{product.category}</p><h1 className="page-title">{product.name}</h1><p className="mt-5 max-w-2xl text-base leading-8 text-white/70">{product.summary}</p></div></section>
    <section className="section-pad"><div className="container-shell grid gap-10 lg:grid-cols-2">
      <img src={product.image} alt={product.name} className="h-[420px] w-full rounded-3xl object-cover" />
      <div><p className="eyebrow">Product overview</p><h2 className="font-display text-3xl font-extrabold text-navy-900">Product information</h2><p className="mt-5 leading-8 text-slate-600">{product.description || product.summary}</p>
        {product.specifications?.length > 0 && <div className="mt-7"><h3 className="font-bold text-navy-900">Specifications</h3><ul className="mt-3 space-y-3">{product.specifications.map(s => <li key={s} className="flex items-center gap-2 text-sm text-slate-600"><CheckCircle2 size={17} className="text-gold-600" />{s}</li>)}</ul></div>}
        <dl className="mt-7 grid grid-cols-2 gap-4">{product.packaging && <div className="rounded-xl bg-mist p-4"><dt className="text-xs uppercase tracking-wider text-slate-500">Packaging</dt><dd className="mt-1 font-semibold text-navy-900">{product.packaging}</dd></div>}{product.moq && <div className="rounded-xl bg-mist p-4"><dt className="text-xs uppercase tracking-wider text-slate-500">MOQ</dt><dd className="mt-1 font-semibold text-navy-900">{product.moq}</dd></div>}</dl>
        <Link to="/contact" className="btn-primary mt-8">Request Product Quote <ArrowUpRight size={16} /></Link>
      </div>
    </div></section><CTASection />
  </>
}
