import { useEffect, useState } from 'react';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EXTERNAL_LINKS, HERO_SLIDES } from '../data/pujaData';
import { ResilientImage } from './ResilientImage';

const FLIP_INTERVAL_MS = 4500;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, FLIP_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="home"
      className="relative min-h-[580px] lg:min-h-[640px] flex items-center bg-[#190804] text-[#FAF7F2] overflow-hidden"
    >
      <div className="absolute inset-0 [perspective:1400px] bg-[#190804]">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={currentSlide.src}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, rotateY: 90, scale: 1.04 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, rotateY: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, rotateY: -90, scale: 0.96 }
            }
            transition={{
              duration: prefersReducedMotion ? 0.3 : 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0 [backface-visibility:hidden] will-change-transform"
          >
            <ResilientImage
              src={currentSlide.src}
              alt={currentSlide.alt}
              className={`w-full h-full object-cover ${currentSlide.objectPosition}`}
              fallbackLabel={currentSlide.label}
            />
          </motion.div>
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#190804]/92 via-[#190804]/76 to-[#190804]/40 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#190804]/65 via-transparent to-[#190804]/30 pointer-events-none"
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

          <h1 className="font-sans text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.15] tracking-tight text-[#FFF6E5] text-balance">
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

        <div
          className="mt-10 flex items-center gap-2"
          role="tablist"
          aria-label="Hero background images"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show ${slide.label}`}
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 rounded-sm transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5B552] ${
                  isActive
                    ? 'w-10 bg-[#E5B552]'
                    : 'w-5 bg-[#FAF7F2]/35 hover:bg-[#FAF7F2]/65'
                }`}
              />
            );
          })}
          <span className="ml-2 text-xs text-[#E3D3BD] tabular-nums">
            0{activeIndex + 1} / 0{HERO_SLIDES.length} · {currentSlide.label}
          </span>
        </div>
      </div>
    </section>
  );
}
