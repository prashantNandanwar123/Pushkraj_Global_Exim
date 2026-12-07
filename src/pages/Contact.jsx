import { useState } from 'react'
import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { company } from '../data/companyData'

const initial = { name: '', business: '', email: '', phone: '', country: '', product: '', quantity: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState('')
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = e => {
    e.preventDefault()
    setStatus('Your details passed frontend validation. Connect a backend or form service to deliver this enquiry.')
  }
  return <>
    <section className="page-hero"><div className="container-shell relative z-10"><p className="eyebrow">Contact our team</p><h1 className="page-title">Let’s discuss your <span className="text-gold-300">requirements.</span></h1><p className="mt-5 max-w-2xl text-base leading-8 text-white/70">Share a few details about your business enquiry. Our contact information can be updated once confirmed by the company.</p></div></section>
    <section className="section-pad"><div className="container-shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
      <div>
        <SectionTitle eyebrow="Get in touch" title="Start a business conversation." description="Whether you are exploring sourcing, supply or trade opportunities, share your requirements with us." />
        <div className="mt-8 space-y-5">
          <div className="flex gap-4"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600"><Mail size={20} /></span><div><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Email</p>{company.email ? <a href={`mailto:${company.email}`} className="mt-1 block font-semibold text-navy-900">{company.email}</a> : <p className="mt-1 text-sm text-slate-600">To be provided</p>}</div></div>
          <div className="flex gap-4"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600"><Phone size={20} /></span><div><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone</p>{company.phone ? <a href={`tel:${company.phone}`} className="mt-1 block font-semibold text-navy-900">{company.phone}</a> : <p className="mt-1 text-sm text-slate-600">To be provided</p>}</div></div>
          <div className="flex gap-4"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/10 text-gold-600"><MapPin size={20} /></span><div><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Office address</p><p className="mt-1 text-sm text-slate-600">{company.address || 'To be provided'}</p></div></div>
          {company.whatsapp && <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#20b86a] px-5 py-3 text-sm font-bold text-white"><MessageCircle size={18} /> Chat on WhatsApp</a>}
        </div>
      </div>
      <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
        <h2 className="font-display text-2xl font-extrabold text-navy-900">Send an enquiry</h2>
        <p className="mt-2 text-sm text-slate-500">Fields marked * are required.</p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <Field label="Full name *" name="name" value={form.name} onChange={update} required />
          <Field label="Company name" name="business" value={form.business} onChange={update} />
          <Field label="Email address *" name="email" type="email" value={form.email} onChange={update} required />
          <Field label="Phone number *" name="phone" value={form.phone} onChange={update} required />
          <Field label="Country" name="country" value={form.country} onChange={update} />
          <Field label="Product interested in" name="product" value={form.product} onChange={update} />
          <Field label="Estimated quantity" name="quantity" value={form.quantity} onChange={update} />
          <div className="sm:col-span-2"><label className="form-label" htmlFor="message">Message *</label><textarea id="message" name="message" value={form.message} onChange={update} required rows="5" className="form-input resize-y" placeholder="Tell us about your requirements..." /></div>
        </div>
        <button type="submit" className="btn-primary mt-6 w-full justify-center sm:w-auto">Submit Enquiry <Send size={16} /></button>
        {status && <p role="status" className="mt-4 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">{status}</p>}
      </form>
    </div></section>
  </>
}

function Field({ label, name, value, onChange, type = 'text', required = false }) {
  return <div><label className="form-label" htmlFor={name}>{label}</label><input id={name} name={name} type={type} value={value} onChange={onChange} required={required} className="form-input" /></div>
}
