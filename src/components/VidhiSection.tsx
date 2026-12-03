import { VIDHI_STEPS } from '../data/pujaData';

export function VidhiSection() {
  return (
    <section id="vidhi" className="bg-[#FAF7F2] py-16 lg:py-24 border-b border-[#E5DCCB]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#9E3B16]">
            Vedic Procedure · पूजा की प्रक्रिया
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#240E08] text-balance">
            Puja Vidhi Sequence
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5C473E]">
            Traditional steps followed carefully during every religious ceremony at Trimbakeshwar.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5">
          {VIDHI_STEPS.map((item) => (
            <li
              key={item.step}
              className="pt-5 border-t border-[#D6C8B0] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-2xl font-bold text-[#9E3B16] tabular-nums">
                    {item.step}
                  </span>
                  <span className="text-xs font-medium text-[#7A5E52]">{item.hindiTitle}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#240E08]">{item.title}</h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4A3830]">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
