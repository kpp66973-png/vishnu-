import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/pujaData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#FAF7F2] py-16 lg:py-24 border-b border-[#E5DCCB]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-[#E5DCCB]">
              <ResilientImage
                src={GENERATED_IMAGES.aboutRitual}
                alt="Traditional copper kalash, brass diya lamp, mango leaves, and marigold petals prepared for Vedic puja at Trimbakeshwar"
                className="w-full h-full object-cover"
                fallbackLabel="Vedic Kalash & Samagri"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider text-[#9E3B16]">
              About Us · Trimbakeshwar Jyotirlinga
            </p>

            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#240E08] text-balance leading-tight">
              Welcome to Trimbakeshwar
            </h2>

            <div className="mt-5 space-y-4 text-[15px] sm:text-base leading-relaxed text-[#4A3830]">
              <p>
                Welcome to the official website of Trimbakeshwar Pandit Vishnu Shastri.
              </p>
              <p>
                Trimbakeshwar is one of the twelve sacred Jyotirlinga pilgrimage destinations
                associated with Lord Shiva, nestled near the origin of the holy Godavari river in
                Maharashtra. Devotees from across India visit this sacred town to perform
                traditional Vedic rituals and seek spiritual peace.
              </p>
              <p>
                We provide clear guidance and complete arrangements for Hindu religious
                ceremonies, Samagri preparation, and Vedic puja vidhi at Trimbakeshwar.
              </p>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 bg-[#240E08] text-[#FAF7F2] text-sm font-semibold rounded-md hover:bg-[#3A1910] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E3B16]"
              >
                <span>Enquire for Puja Dates</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#E5DCCB] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div>
            <p className="text-xs font-medium text-[#7A5E52]">Sacred Location</p>
            <p className="mt-1 font-display text-lg font-semibold text-[#240E08]">
              Trimbak, Nashik District
            </p>
            <p className="mt-1 text-sm text-[#5C473E]">
              Near Trimbakeshwar Jyotirlinga Temple, Maharashtra
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#7A5E52]">Ritual Tradition</p>
            <p className="mt-1 font-display text-lg font-semibold text-[#240E08]">
              Scriptural Vedic Vidhi
            </p>
            <p className="mt-1 text-sm text-[#5C473E]">
              Guided Sankalp, Mantra Jaap, Havan, and Aarti procedures
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#7A5E52]">Ceremony Support</p>
            <p className="mt-1 font-display text-lg font-semibold text-[#240E08]">
              Complete Samagri Guidance
            </p>
            <p className="mt-1 text-sm text-[#5C473E]">
              Assistance with muhurat timings and ritual preparations
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
