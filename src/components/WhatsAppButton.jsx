import { MessageCircle } from 'lucide-react'
import { company } from '../data/companyData'

export default function WhatsAppButton() {
  if (!company.whatsapp) return null
  return (
    <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#20b86a] text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#169d58]">
      <MessageCircle size={25} />
    </a>
  )
}
