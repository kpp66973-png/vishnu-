import { EXTERNAL_LINKS } from '../data/pujaData';

export function Footer() {
  return (
    <footer className="bg-[#160804] text-[#E3D3BD] py-12 border-t border-[#E5B552]/20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-bold text-[#F5D084]">
            Trimbakeshwar Pandit Vishnu Shastri
          </p>
          <p className="mt-1 text-xs text-[#C7B49B]">
            Traditional Vedic Puja &amp; Religious Services · Trimbak, Nashik, Maharashtra
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#EFE3D0]">
          <a href="#about" className="hover:text-[#F5D084] transition-colors">
            About
          </a>
          <a href="#services" className="hover:text-[#F5D084] transition-colors">
            Puja Services
          </a>
          <a href="#vidhi" className="hover:text-[#F5D084] transition-colors">
            Puja Vidhi
          </a>
          <a href="#gallery" className="hover:text-[#F5D084] transition-colors">
            Gallery
          </a>
          <a href="#faq" className="hover:text-[#F5D084] transition-colors">
            FAQ
          </a>
          <a
            href={EXTERNAL_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F5D084] transition-colors"
          >
            YouTube
          </a>
          <a
            href={`tel:+${EXTERNAL_LINKS.whatsappNumber}`}
            className="hover:text-[#F5D084] transition-colors tabular-nums"
          >
            Call ({EXTERNAL_LINKS.whatsappDisplay})
          </a>
          <a
            href={EXTERNAL_LINKS.whatsappBase}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F5D084] transition-colors tabular-nums"
          >
            WhatsApp ({EXTERNAL_LINKS.whatsappDisplay})
          </a>
          <a
            href={EXTERNAL_LINKS.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F5D084] transition-colors"
          >
            Google Maps
          </a>
        </nav>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#A8937B]">
        <p>© 2026 Trimbakeshwar Pandit Vishnu Shastri. All Rights Reserved.</p>
        <p>ॐ नमः शिवाय · हर हर महादेव</p>
      </div>
    </footer>
  );
}
