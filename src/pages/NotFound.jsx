import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return <section className="grid min-h-[60vh] place-items-center px-5 py-20 text-center"><div><p className="font-display text-6xl font-extrabold text-gold-500">404</p><h1 className="mt-4 font-display text-3xl font-extrabold text-navy-900">Page not found</h1><p className="mt-3 text-slate-600">The page you are looking for may have moved or does not exist.</p><Link to="/" className="btn-primary mt-7"><ArrowLeft size={16} /> Back to home</Link></div></section>
}
