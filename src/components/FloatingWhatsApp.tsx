import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/restaurant';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Millo on WhatsApp to enquire about a table reservation"
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 border border-[#1C3126] bg-[#1C3126] px-4 py-3 text-[#F8F4EC] shadow-lg transition-all duration-300 hover:border-[#2C6E49] hover:bg-[#2C6E49] sm:right-7 sm:bottom-7"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden text-[11px] font-semibold uppercase tracking-[0.16em] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
