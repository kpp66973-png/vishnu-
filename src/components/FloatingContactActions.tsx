import { Phone } from 'lucide-react';
import { buildWhatsAppBookingUrl, EXTERNAL_LINKS } from '../data/pujaData';

const FLOATING_WHATSAPP_URL = buildWhatsAppBookingUrl(
  'Namaste Pandit Vishnu Shastri Ji, I would like to enquire about Trimbakeshwar Puja.'
);

export function FloatingContactActions() {
  return (
    <div
      aria-label="Floating call and WhatsApp contact buttons"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5"
    >
      <a
        href={`tel:+${EXTERNAL_LINKS.whatsappNumber}`}
        aria-label={`Call ${EXTERNAL_LINKS.whatsappDisplay}`}
        className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg bg-[#240E08] text-[#F5D084] border border-[#E5B552]/70 text-xs sm:text-sm font-semibold shadow-lg hover:bg-[#35140D] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B552]"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="sm:hidden">Call Now</span>
        <span className="hidden sm:inline">Call 91710 29981</span>
      </a>

      <a
        href={FLOATING_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Message on WhatsApp ${EXTERNAL_LINKS.whatsappDisplay}`}
        className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg bg-[#1D8A4E] text-[#FFFFFF] text-xs sm:text-sm font-semibold shadow-lg hover:bg-[#16733F] hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 shrink-0 fill-current"
          aria-hidden="true"
        >
          <path d="M12.04 2a9.93 9.93 0 0 0-8.46 15.16L2.5 21.5l4.46-1.06A9.94 9.94 0 1 0 12.04 2Zm5.78 14.08c-.24.68-1.42 1.3-1.97 1.38-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.33 2.39 1.48.3.15.47.12.64-.08.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.08.12.08.7-.16 1.38Z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
