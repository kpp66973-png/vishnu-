import { ExternalLink } from 'lucide-react';
import { EXTERNAL_LINKS } from '../data/pujaData';

export function VideoAndFaqSection() {
  return (
    <section id="video" className="bg-[#1F0B06] text-[#FAF7F2] py-16 lg:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-[#F5D084]">
              Watch Our Video · दर्शन एवं पूजा जानकारी
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#FFF6E5] text-balance">
              Trimbakeshwar Puja &amp; Darshan
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#E3D3BD]">
              Watch our YouTube video to learn more about Trimbakeshwar rituals and temple
              surroundings.
            </p>
          </div>

          <a
            href={EXTERNAL_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 bg-[#E5B552] text-[#240E08] text-sm font-semibold rounded-md hover:bg-[#F0C86E] transition-colors duration-150 self-start md:self-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF7F2]"
          >
            <span>Watch on YouTube</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="aspect-video w-full rounded-xl overflow-hidden border border-[#E5B552]/40 bg-[#140704]">
          <iframe
            src={EXTERNAL_LINKS.youtubeEmbed}
            title="Pandit Vishnu Shastri Trimbakeshwar YouTube Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
