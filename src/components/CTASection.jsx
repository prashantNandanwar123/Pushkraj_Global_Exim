import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function CTASection({ title = 'Looking for a Reliable Global Trading Partner?', description = 'Share your requirements with our team and start a business conversation.' }) {
  return (
    <section className="section-pad">
      <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative overflow-hidden rounded-3xl bg-navy-900 px-7 py-12 sm:px-12 sm:py-16">
        <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border border-gold-300/20" />
        <div className="absolute -right-4 -top-16 h-56 w-56 rounded-full border border-gold-300/20" />
        <div className="relative max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-300">Let’s work together</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-xl leading-7 text-white/65">{description}</p>
          <Link to="/contact" className="btn-gold mt-8">Discuss Your Requirements <ArrowUpRight size={17} /></Link>
        </div>
      </motion.div>
    </section>
  )
}
