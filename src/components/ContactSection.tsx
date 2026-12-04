import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppBookingUrl,
  EXTERNAL_LINKS,
  PUJA_SERVICES,
} from '../data/pujaData';

interface ContactSectionProps {
  selectedPujaId: string;
}

interface FormErrors {
  fullName?: string;
  contactInfo?: string;
  pujaId?: string;
}

export function ContactSection({ selectedPujaId }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [pujaId, setPujaId] = useState(selectedPujaId || PUJA_SERVICES[0].id);
  const [preferredDate, setPreferredDate] = useState('');
  const [gotraNotes, setGotraNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedPujaId) {
      setPujaId(selectedPujaId);
      setSubmitted(false);
    }
  }, [selectedPujaId]);

  const selectedService =
    PUJA_SERVICES.find((service) => service.id === pujaId) ?? PUJA_SERVICES[0];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const trimmedContact = contactInfo.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digitsOnly = trimmedContact.replace(/\D/g, '');
    const isPhone = digitsOnly.length >= 10 && digitsOnly.length <= 15;

    if (!isEmail && !isPhone) {
      nextErrors.contactInfo = 'Enter a valid 10-digit phone number or email address.';
    }

    if (!pujaId) {
      nextErrors.pujaId = 'Please select a puja ceremony.';
    }

    return nextErrors;
  };

  const enquirySummary = [
    `Namaste Pandit Vishnu Shastri Ji,`,
    `Puja Booking Enquiry: ${selectedService.title} (${selectedService.hindiTitle})`,
    `Devotee Name: ${fullName.trim()}`,
    `Contact: ${contactInfo.trim()}`,
    preferredDate ? `Preferred Date: ${preferredDate}` : null,
    gotraNotes.trim() ? `Gotra / Notes: ${gotraNotes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppBookingUrl(enquirySummary);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setCopied(false);

      const link = document.createElement('a');
      link.href = whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(enquirySummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="bg-[#F3ECE0] py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#9E3B16]">
                Book Your Puja · संपर्क एवं स्थान
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-[#240E08] text-balance">
                Enquire &amp; Visit Trimbakeshwar
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4A3830]">
                For puja arrangements, muhurat guidance, and temple visit directions, prepare your
                ceremony enquiry here or open our location directly on Google Maps.
              </p>
            </div>

            <div className="bg-[#240E08] text-[#FAF7F2] rounded-xl p-6 sm:p-7 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#F5D084]">Temple Destination</p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#FFF6E5]">
                  Trimbakeshwar, Maharashtra
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E3D3BD]">
                  Trimbak Town, Nashik District, Maharashtra 422212. Near Trimbakeshwar Jyotirlinga
                  Mandir.
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5B552]/20 space-y-2">
                <p className="text-xs font-medium text-[#F5D084]">WhatsApp &amp; Booking Contact</p>
                <a
                  href={`tel:+${EXTERNAL_LINKS.whatsappNumber}`}
                  className="inline-flex items-center gap-2 text-lg font-display font-bold text-[#FFF6E5] hover:text-[#F5D084] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#E5B552]" aria-hidden="true" />
                  <span>{EXTERNAL_LINKS.whatsappDisplay}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-[#E5B552]/20 flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={`tel:+${EXTERNAL_LINKS.whatsappNumber}`}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 bg-[#9E3B16] text-[#FAF7F2] text-sm font-semibold rounded-md hover:bg-[#822F10] transition-colors duration-150 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={EXTERNAL_LINKS.whatsappBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 bg-[#1D8A4E] text-[#FFFFFF] text-sm font-semibold rounded-md hover:bg-[#16733F] transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <a
                  href={EXTERNAL_LINKS.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 bg-[#E5B552] text-[#240E08] text-sm font-semibold rounded-md hover:bg-[#F0C86E] transition-colors duration-150 whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open Location in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={EXTERNAL_LINKS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 border border-[#E5B552]/50 text-[#FAF7F2] text-sm font-medium rounded-md hover:bg-white/10 transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Watch Puja Video on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] rounded-xl border border-[#E5DCCB] p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="space-y-5" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#166534] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#240E08]">
                      WhatsApp Booking Message Ready
                    </h3>
                    <p className="mt-1 text-sm text-[#4A3830]">
                      Your booking message for{' '}
                      <span className="font-semibold text-[#240E08] tabular-nums">
                        {EXTERNAL_LINKS.whatsappDisplay}
                      </span>{' '}
                      is formatted below. If WhatsApp did not open automatically, click Send on
                      WhatsApp below.
                    </p>
                  </div>
                </div>

                <pre className="p-4 bg-[#FAF7F2] border border-[#E5DCCB] rounded-lg text-xs sm:text-sm text-[#240E08] whitespace-pre-wrap font-sans leading-relaxed">
                  {enquirySummary}
                </pre>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 bg-[#1D8A4E] text-[#FFFFFF] text-sm font-semibold rounded-md hover:bg-[#16733F] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>

                  <a
                    href={`tel:+${EXTERNAL_LINKS.whatsappNumber}`}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 bg-[#240E08] text-[#F5D084] text-sm font-semibold rounded-md hover:bg-[#35140D] transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call {EXTERNAL_LINKS.whatsappDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 bg-[#9E3B16] text-[#FAF7F2] text-sm font-semibold rounded-md hover:bg-[#822F10] transition-colors whitespace-nowrap"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
                  </button>

                  <a
                    href={EXTERNAL_LINKS.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 border border-[#D6C8B0] text-[#240E08] text-sm font-semibold rounded-md hover:bg-[#FAF7F2] transition-colors whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 text-[#9E3B16]" aria-hidden="true" />
                    <span>Google Maps</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="min-h-11 px-4 py-2 text-sm font-medium text-[#5C473E] hover:text-[#240E08]"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#240E08]">
                    Puja Arrangement Enquiry
                  </h3>
                  <p className="mt-1 text-sm text-[#5C473E]">
                    Select your ritual and prepare your Sankalp &amp; schedule details.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="devotee-name"
                      className="block text-xs font-semibold text-[#240E08] mb-1.5"
                    >
                      Full Name <span className="text-[#9E3B16]">*</span>
                    </label>
                    <input
                      id="devotee-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      placeholder="Enter devotee name"
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full min-h-11 px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6C8B0] rounded-md text-[#240E08] placeholder:text-[#8C776B] focus:outline-none focus:border-[#9E3B16] focus:ring-1 focus:ring-[#9E3B16]"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block text-xs font-semibold text-[#240E08] mb-1.5"
                    >
                      Phone Number or Email <span className="text-[#9E3B16]">*</span>
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      value={contactInfo}
                      onChange={(e) => {
                        setContactInfo(e.target.value);
                        if (errors.contactInfo) setErrors({ ...errors, contactInfo: undefined });
                      }}
                      placeholder="10-digit mobile or email"
                      aria-invalid={Boolean(errors.contactInfo)}
                      className="w-full min-h-11 px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6C8B0] rounded-md text-[#240E08] placeholder:text-[#8C776B] focus:outline-none focus:border-[#9E3B16] focus:ring-1 focus:ring-[#9E3B16]"
                    />
                    {errors.contactInfo && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.contactInfo}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="puja-select"
                      className="block text-xs font-semibold text-[#240E08] mb-1.5"
                    >
                      Puja Service <span className="text-[#9E3B16]">*</span>
                    </label>
                    <select
                      id="puja-select"
                      value={pujaId}
                      onChange={(e) => setPujaId(e.target.value)}
                      className="w-full min-h-11 px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6C8B0] rounded-md text-[#240E08] focus:outline-none focus:border-[#9E3B16] focus:ring-1 focus:ring-[#9E3B16]"
                    >
                      {PUJA_SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title} ({service.hindiTitle})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block text-xs font-semibold text-[#240E08] mb-1.5"
                    >
                      Preferred Date (Optional)
                    </label>
                    <input
                      id="preferred-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full min-h-11 px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6C8B0] rounded-md text-[#240E08] focus:outline-none focus:border-[#9E3B16] focus:ring-1 focus:ring-[#9E3B16]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="gotra-notes"
                    className="block text-xs font-semibold text-[#240E08] mb-1.5"
                  >
                    Gotra &amp; Ritual Notes (Optional)
                  </label>
                  <textarea
                    id="gotra-notes"
                    rows={3}
                    value={gotraNotes}
                    onChange={(e) => setGotraNotes(e.target.value)}
                    placeholder="Share gotra, number of devotees, or questions about muhurat and samagri"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#D6C8B0] rounded-md text-[#240E08] placeholder:text-[#8C776B] focus:outline-none focus:border-[#9E3B16] focus:ring-1 focus:ring-[#9E3B16]"
                  />
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-6 py-3 bg-[#1D8A4E] text-[#FFFFFF] text-sm font-semibold rounded-md hover:bg-[#16733F] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D8A4E]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send Booking on WhatsApp</span>
                  </button>

                  <span className="text-xs text-[#6B5449] tabular-nums">
                    WhatsApp: {EXTERNAL_LINKS.whatsappDisplay}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
