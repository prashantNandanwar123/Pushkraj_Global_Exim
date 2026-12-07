export default function SectionTitle({ eyebrow, title, description, light = false, centered = false }) {
  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl`}>
      {eyebrow && <p className={`mb-3 text-xs font-bold uppercase tracking-[0.22em] ${light ? 'text-gold-300' : 'text-gold-600'}`}>{eyebrow}</p>}
      <h2 className={`font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl ${light ? 'text-white' : 'text-navy-900'}`}>{title}</h2>
      {description && <p className={`mt-4 text-base leading-7 ${light ? 'text-white/70' : 'text-slate-600'}`}>{description}</p>}
    </div>
  )
}
