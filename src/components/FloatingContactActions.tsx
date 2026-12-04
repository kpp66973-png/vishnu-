import { MessageCircle, Phone } from 'lucide-react';
import { EXTERNAL_LINKS } from '../data/pujaData';

export function FloatingContactActions() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5"
    >
      <a
        href={`tel:+${EXTERNAL_LINKS.whatsappNumber}`}
        aria-label={`Call ${EXTERNAL_LINKS.whatsappDisplay}`}
        className="inline-flex items-center justify-center gap-2 h-10 px-3.5 sm:px-4 rounded-lg bg-[#240E08] text-[#F5D084] border border-[#E5B552]/60 text-xs sm:text-sm font-semibold shadow-lg hover:bg-[#35140D] transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B552]"
      >
        <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Call 91710 29981</span>
      </a>

      <a
        href={EXTERNAL_LINKS.whatsappBase}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp ${EXTERNAL_LINKS.whatsappDisplay}`}
        className="inline-flex items-center justify-center gap-2 h-10 px-3.5 sm:px-4 rounded-lg bg-[#1D8A4E] text-[#FFFFFF] text-xs sm:text-sm font-semibold shadow-lg hover:bg-[#16733F] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
