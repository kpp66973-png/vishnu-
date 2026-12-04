import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { EXTERNAL_LINKS, GENERATED_IMAGES } from '../data/pujaData';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[580px] lg:min-h-[640px] flex items-center bg-[#1F0B06] text-[#FAF7F2] overflow-hidden"
    >
      <div className="absolute inset-0">
        <ResilientImage
          src={GENERATED_IMAGES.heroTemple}
          alt="Ancient carved stone temple courtyard in Trimbakeshwar lit by brass oil lamps at dawn"
          className="w-full h-full object-cover object-center"
          fallbackLabel="Trimbakeshwar Temple Courtyard"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#190804]/92 via-[#190804]/78 to-[#190804]/45"
        />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#F5D084] mb-4">
            <span>ॐ नमः शिवाय</span>
            <span className="mx-2 text-[#E5B552]/50" aria-hidden="true">
              ·
            </span>
            <span>हर हर महादेव</span>
            <span className="mx-2 text-[#E5B552]/50" aria-hidden="true">
              ·
            </span>
            <span>Trimbakeshwar, Maharashtra</span>
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.12] tracking-tight text-[#FFF6E5] text-balance">
            Trimbakeshwar Pandit Vishnu Shastri
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#EFE3D0] max-w-xl">
            Experience traditional Vedic puja and sacred religious rituals at the holy land of
            Trimbakeshwar, Maharashtra. पूजा-पाठ एवं वैदिक अनुष्ठान के लिए संपर्क करें।
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 bg-[#E5B552] text-[#240E08] font-semibold text-sm rounded-md hover:bg-[#F0C86E] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              <span>Explore Puja Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={`tel:+${EXTERNAL_LINKS.whatsappNumber}`}
              className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-3 border border-[#E5B552]/70 text-[#FAF7F2] font-semibold text-sm rounded-md hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B552]"
            >
              <Phone className="w-4 h-4 text-[#F5D084]" aria-hidden="true" />
              <span>Call {EXTERNAL_LINKS.whatsappDisplay}</span>
            </a>

            <a
              href={EXTERNAL_LINKS.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-3 bg-[#1D8A4E] text-[#FFFFFF] font-semibold text-sm rounded-md hover:bg-[#16733F] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="mt-4">
            <a
              href={EXTERNAL_LINKS.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#E3D3BD] hover:text-[#F5D084] underline-offset-4 hover:underline transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#F5D084]" aria-hidden="true" />
              <span>View Trimbakeshwar Temple Location on Google Maps</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
