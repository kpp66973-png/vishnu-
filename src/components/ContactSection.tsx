import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppBookingUrl,
  EXTERNAL_LINKS,
  PUJA_SERVICES,
} from '../data/pujaData';

interface ContactSectionProps {
  selectedPujaId: string;
}

export function ContactSection({ selectedPujaId }: ContactSectionProps) {
  const selectedService = PUJA_SERVICES.find((service) => service.id === selectedPujaId);

  const whatsappBookingUrl = buildWhatsAppBookingUrl(
    selectedService
      ? `Namaste Pandit Vishnu Shastri Ji, I would like to book ${selectedService.title} (${selectedService.hindiTitle}) at Trimbakeshwar.`
      : 'Namaste Pandit Vishnu Shastri Ji, I would like to book a puja at Trimbakeshwar.'
  );

  return (
    <section id="contact" className="bg-[#F3ECE0] py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="bg-[#240E08] text-[#FAF7F2] rounded-xl border border-[#E5B552]/25 p-8 sm:p-12 text-center">
          <p className="text-xs font-semibold tracking-wider text-[#F5D084]">
            Book Your Puja · संपर्क एवं स्थान
          </p>

          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#FFF6E5] text-balance">
            Booking Call and WhatsApp
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#E3D3BD] max-w-xl mx-auto">
            Connect directly with Pandit Vishnu Shastri for Trimbakeshwar puja booking, muhurat
            timings, and complete samagri arrangements.
          </p>

          <div className="mt-6">
            <a
              href={`tel:+${EXTERNAL_LINKS.whatsappNumber}`}
              className="inline-flex items-center justify-center gap-2 text-2xl sm:text-3xl font-display font-bold text-[#F5D084] hover:text-[#FFF6E5] transition-colors tabular-nums"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{EXTERNAL_LINKS.whatsappDisplay}</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-12 px-7 py-3 bg-[#1D8A4E] text-[#FFFFFF] text-sm sm:text-base font-semibold rounded-md hover:bg-[#16733F] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Book on WhatsApp</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={`tel:+${EXTERNAL_LINKS.whatsappNumber}`}
              className="inline-flex items-center justify-center gap-2 min-h-12 px-6 py-3 bg-[#9E3B16] text-[#FAF7F2] text-sm sm:text-base font-semibold rounded-md hover:bg-[#822F10] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B552]"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E5B552]/20 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm text-[#E3D3BD]">
            <a
              href={EXTERNAL_LINKS.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#F5D084] transition-colors whitespace-nowrap"
            >
              <MapPin className="w-4 h-4 text-[#E5B552] shrink-0" aria-hidden="true" />
              <span>Open Location in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={EXTERNAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#F5D084] transition-colors whitespace-nowrap"
            >
              <span>Watch on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
