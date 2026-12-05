import { useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, Phone, X } from 'lucide-react';
import {
  buildWhatsAppBookingUrl,
  EXTERNAL_LINKS,
  GENERATED_IMAGES,
  PUJA_SERVICES,
  type PujaCategory,
  type PujaService,
} from '../data/pujaData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectPujaForEnquiry: (pujaId: string) => void;
}

const FILTER_TABS: { id: PujaCategory; label: string }[] = [
  { id: 'all', label: 'All Pujas' },
  { id: 'dosh', label: 'Dosh Shanti' },
  { id: 'pitru', label: 'Pitru & Shraddha' },
  { id: 'abhishek', label: 'Jaap & Graha' },
];

export function ServicesSection({ onSelectPujaForEnquiry }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PujaCategory>('all');
  const [detailPuja, setDetailPuja] = useState<PujaService | null>(null);

  const visibleServices =
    activeCategory === 'all'
      ? PUJA_SERVICES
      : PUJA_SERVICES.filter((service) => service.category === activeCategory);

  const featuredService =
    activeCategory === 'all' ? visibleServices.find((s) => s.featured) : undefined;
  const gridServices = featuredService
    ? visibleServices.filter((s) => s.id !== featuredService.id)
    : visibleServices;

  const handleBookFromModal = (pujaId: string) => {
    setDetailPuja(null);
    onSelectPujaForEnquiry(pujaId);
  };

  return (
    <section id="services" className="bg-[#F3ECE0] py-16 lg:py-24 border-b border-[#E5DCCB]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9E3B16]">
              Our Puja Services · धार्मिक पूजा एवं अनुष्ठान
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#240E08] text-balance">
              Traditional Vedic Rituals at Trimbakeshwar
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter puja services"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE0CE] rounded-lg self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E3B16] ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#240E08] shadow-xs'
                      : 'text-[#5C473E] hover:text-[#240E08]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {featuredService && (
          <article className="mb-6 bg-[#FFFFFF] rounded-xl border border-[#E5DCCB] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 min-h-[260px] lg:min-h-[320px] bg-[#240E08]">
              <ResilientImage
                src={featuredService.image || GENERATED_IMAGES.havanFire}
                alt={featuredService.imageAlt || featuredService.title}
                className="w-full h-full object-cover"
                fallbackLabel={featuredService.title}
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#7A5E52] tabular-nums">
                  <span>{featuredService.number}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{featuredService.categoryLabel}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{featuredService.hindiTitle}</span>
                </p>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#240E08]">
                  {featuredService.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A3830]">
                  {featuredService.summary}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#6B5449]">
                  {featuredService.ritualFocus}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EFE7D8] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectPujaForEnquiry(featuredService.id)}
                  className="inline-flex items-center justify-center min-h-10 px-5 py-2.5 bg-[#9E3B16] text-[#FAF7F2] text-sm font-semibold rounded-md hover:bg-[#822F10] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E3B16]"
                >
                  Enquire for This Puja
                </button>

                <button
                  type="button"
                  onClick={() => setDetailPuja(featuredService)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 py-2.5 text-sm font-semibold text-[#240E08] hover:text-[#9E3B16] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E3B16]"
                >
                  <span>View Vidhi Scope</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {gridServices.map((service) => (
            <article
              key={service.id}
              className="bg-[#FFFFFF] rounded-xl border border-[#E5DCCB] overflow-hidden flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                {service.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#EFE7D8] bg-[#240E08]">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      className="w-full h-full object-cover"
                      fallbackLabel={service.title}
                    />
                  </div>
                )}

                <div className="p-6 pb-0">
                  <p className="text-xs font-medium text-[#7A5E52] tabular-nums">
                    <span>{service.number}</span>
                    <span className="mx-2" aria-hidden="true">
                      ·
                    </span>
                    <span>{service.categoryLabel}</span>
                  </p>

                  <h3 className="mt-2.5 font-display text-xl font-bold text-[#240E08]">
                    {service.title}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-[#9E3B16]">{service.hindiTitle}</p>

                  <p className="mt-3 text-sm leading-relaxed text-[#4A3830]">{service.summary}</p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <div className="mt-6 pt-4 border-t border-[#EFE7D8] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setDetailPuja(service)}
                    className="text-xs font-semibold text-[#240E08] hover:text-[#9E3B16] underline-offset-4 hover:underline py-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E3B16]"
                  >
                    Ritual Details
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectPujaForEnquiry(service.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E3B16] hover:text-[#7A2C0F] py-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#9E3B16]"
                  >
                    <span>Select for Enquiry</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {detailPuja && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="puja-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#190804]/70 backdrop-blur-xs"
          onClick={() => setDetailPuja(null)}
        >
          <div
            className="w-full max-w-lg bg-[#FAF7F2] rounded-xl border border-[#E5DCCB] p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#7A5E52] tabular-nums">
                  <span>{detailPuja.number}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{detailPuja.categoryLabel}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{detailPuja.hindiTitle}</span>
                </p>
                <h3
                  id="puja-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-[#240E08]"
                >
                  {detailPuja.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setDetailPuja(null)}
                aria-label="Close ritual details"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#4A3830] hover:bg-[#EAE0CE] transition-colors focus-visible:outline-2 focus-visible:outline-[#9E3B16]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {detailPuja.image && (
              <div className="mt-4 aspect-[16/9] w-full rounded-lg overflow-hidden border border-[#E5DCCB] bg-[#240E08]">
                <ResilientImage
                  src={detailPuja.image}
                  alt={detailPuja.imageAlt || detailPuja.title}
                  className="w-full h-full object-cover"
                  fallbackLabel={detailPuja.title}
                />
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-[#4A3830]">{detailPuja.ritualFocus}</p>

            <div className="mt-5 pt-5 border-t border-[#E5DCCB]">
              <p className="text-xs font-semibold text-[#240E08] mb-3">
                Traditional Procedure Included
              </p>
              <ul className="space-y-2.5">
                {detailPuja.vidhiNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5 text-sm text-[#4A3830]">
                    <Check
                      className="w-4 h-4 text-[#9E3B16] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`tel:+${EXTERNAL_LINKS.whatsappNumber}`}
                  className="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 py-2 bg-[#240E08] text-[#F5D084] text-xs sm:text-sm font-semibold rounded-md hover:bg-[#35140D] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call</span>
                </a>

                <a
                  href={buildWhatsAppBookingUrl(
                    `Namaste Pandit Vishnu Shastri Ji, I want to enquire about ${detailPuja.title} (${detailPuja.hindiTitle}) at Trimbakeshwar.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 py-2 bg-[#1D8A4E] text-[#FFFFFF] text-xs sm:text-sm font-semibold rounded-md hover:bg-[#16733F] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setDetailPuja(null)}
                  className="min-h-10 px-4 py-2 text-sm font-medium text-[#4A3830] hover:text-[#240E08] rounded-md"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleBookFromModal(detailPuja.id)}
                  className="min-h-10 px-5 py-2.5 bg-[#9E3B16] text-[#FAF7F2] text-sm font-semibold rounded-md hover:bg-[#822F10] transition-colors whitespace-nowrap shrink-0"
                >
                  Book This Puja
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
