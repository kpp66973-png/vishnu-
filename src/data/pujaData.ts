export const EXTERNAL_LINKS = {
  maps: 'https://maps.app.goo.gl/LkrdZAHBTinsamaC9?g_st=awb',
  youtube: 'https://youtu.be/QxqTyC11N-w?si=-O2NjS2CTaliTsVV',
  youtubeEmbed: 'https://www.youtube.com/embed/QxqTyC11N-w',
  whatsappNumber: '919171029981',
  whatsappDisplay: '+91 91710 29981',
  whatsappBase: 'https://wa.me/919171029981',
} as const;

export function buildWhatsAppBookingUrl(message: string): string {
  return `${EXTERNAL_LINKS.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const GENERATED_IMAGES = {
  heroTemple: '/src/assets/images/hero_trimbakeshwar_temple_1796292918891.jpg',
  aboutRitual: '/src/assets/images/regenerated_image_1796296791842.png',
  havanFire: '/src/assets/images/havan_sacred_fire_1796292919827.jpg',
} as const;

export interface HeroSlide {
  src: string;
  alt: string;
  label: string;
  objectPosition: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/assets/aistudio/image_815c4c90.png',
    alt: 'Shri Trimbakeshwar Jyotirlinga Temple exterior with carved black stone shikhara and Trishul Stambha',
    label: 'Trimbakeshwar Temple',
    objectPosition: 'object-[center_45%]',
  },
  {
    src: '/assets/aistudio/image_df38914f.png',
    alt: 'Sacred Trimbakeshwar Jyotirlinga adorned with rudraksha, marigold garlands, bilva leaves, and brass lamps during puja',
    label: 'Jyotirlinga Darshan',
    objectPosition: 'object-[center_42%]',
  },
  {
    src: '/assets/aistudio/image_4be3ec89.png',
    alt: 'Traditional Vedic puja mandap with Om Namah Shivaya wall inscription, framed deities, brass idols, and marigold offerings',
    label: 'Vedic Puja Mandap',
    objectPosition: 'object-center',
  },
];

export type PujaCategory = 'all' | 'dosh' | 'pitru' | 'abhishek';

export interface PujaService {
  id: string;
  number: string;
  title: string;
  hindiTitle: string;
  category: Exclude<PujaCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  ritualFocus: string;
  vidhiNotes: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export const PUJA_SERVICES: PujaService[] = [
  {
    id: 'kaal-sarp-dosh',
    number: '01',
    title: 'Kaal Sarp Dosh Puja',
    hindiTitle: 'काल सर्प दोष पूजा',
    category: 'dosh',
    categoryLabel: 'Dosh Shanti',
    summary:
      'Traditional Kaal Sarp Dosh Shanti rituals performed according to Vedic traditions at Trimbakeshwar.',
    ritualFocus:
      'Performed with Rahu-Ketu and Nag Devata worship, Kalash Sthapana, Vedic mantra jaap, and sacred havan.',
    vidhiNotes: [
      'Sankalp with devotee name, gotra, and birth details',
      'Ganesh Pujan, Kalash Sthapana, and Navgraha invocation',
      'Rahu, Ketu, and Nag Devata mantra jaap with Havan',
      'Kushavarta Tirtha Snan guidance and final Aarti',
    ],
    image: '/assets/aistudio/image_64f0e4ef.png',
    imageAlt: 'Kaal Sarp Dosh Puja altar decorated with copper kalash, marigold garlands, white blossoms, and framed deities at Trimbakeshwar',
    featured: true,
  },
  {
    id: 'pitru-dosh',
    number: '02',
    title: 'Pitru Dosh Puja',
    hindiTitle: 'पितृ दोष पूजा',
    category: 'pitru',
    categoryLabel: 'Pitru & Shraddha',
    summary:
      'Vedic Pitru Dosh Nivaran puja performed to seek ancestral peace, harmony, and blessings for the family.',
    ritualFocus:
      'Conducted with traditional Tarpan, Pind Daan, Brahma-Vishnu-Mahesh invocation, and sacred Pitru Shanti mantras.',
    vidhiNotes: [
      'Devotee Sankalp with family gotra and ancestral lineage',
      'Ganesh Pujan, Kalash Sthapana, and Pitru invocation',
      'Traditional Tarpan, Pind Daan, and Vedic mantra recitation',
      'Concluding Shanti Havan, Aarti, and daan guidance',
    ],
    image: '/assets/aistudio/image_dd0eefc1.png',
    imageAlt: 'Pitru Dosh Puja mandap setup with five copper kalash vessels, flowers, grains, and ritual offerings',
  },
  {
    id: 'narayan-nagbali',
    number: '03',
    title: 'Narayan Nagbali Puja',
    hindiTitle: 'नारायण नागबलि पूजा',
    category: 'pitru',
    categoryLabel: 'Pitru & Shraddha',
    summary:
      'Traditional Narayan Nagbali religious ceremony performed at Trimbakeshwar following scriptural Vidhi.',
    ritualFocus:
      'Multi-day ancestral peace and Nagbali ritual conducted strictly as prescribed in Vedic texts.',
    vidhiNotes: [
      'Sankalp and preliminary purification rites',
      'Narayan Bali pind daan and Vedic mantra recitation',
      'Nagbali worship and traditional offerings',
      'Concluding Tarpan, Havan, and Brahmin Bhojan guidance',
    ],
    image: '/assets/aistudio/image_03bd1fbf.png',
    imageAlt: 'Pandit Vishnu Shastri guiding devotees dressed in white during Narayan Nagbali Puja at Trimbakeshwar',
  },
  {
    id: 'mahamrityunjay-jaap',
    number: '04',
    title: 'Mahamrityunjay Jaap',
    hindiTitle: 'महामृत्युंजय जाप',
    category: 'abhishek',
    categoryLabel: 'Jaap & Graha',
    summary:
      'Sacred Vedic Mahamrityunjay Mantra Anushthan performed for health, longevity, and spiritual protection.',
    ritualFocus:
      'Dedicated chanting of the Tryambakam Mahamrityunjay Mantra with Shiva Abhishek, Bilva offerings, and Dashansh Havan.',
    vidhiNotes: [
      'Sankalp with devotee name, gotra, and mantra jaap count',
      'Ganesh, Kalash, and Lord Shiva Rudra Pujan',
      'Continuous Vedic Mahamrityunjay Mantra Jaap Anushthan',
      'Dashansh Havan, Purnahuti, and concluding Shiva Aarti',
    ],
    image: '/assets/aistudio/image_f0605cc7.png',
    imageAlt: 'Traditional Mahamrityunjay Puja altar at Trimbakeshwar with Shiva Parivar frame, copper kalash, marigold garlands, and ritual offerings',
  },
  {
    id: 'mangal-dosh',
    number: '05',
    title: 'Mangal Dosh Puja',
    hindiTitle: 'मंगल दोष पूजा',
    category: 'dosh',
    categoryLabel: 'Dosh Shanti',
    summary:
      'Traditional Mangal Dosh Shanti puja arrangements performed with authentic Vedic procedures.',
    ritualFocus:
      'Focused Mangala Graha worship, Bhat Pujan or Shanti mantra recitation, and sacred havan.',
    vidhiNotes: [
      'Sankalp and Ganesh-Kalash Pujan',
      'Mangala Graha invocation and Vedic mantra jaap',
      'Sacred Havan offerings with traditional samagri',
      'Completion Aarti and blessings',
    ],
    image: '/assets/aistudio/image_edd0c5c9.png',
    imageAlt: 'Devotees performing Mangal Dosh Puja with copper kalash vessels, lit brass diya, and sacred red and yellow mandalas',
  },
  {
    id: 'rahu-ketu-shani',
    number: '06',
    title: 'Rahu Ketu & Shani Puja',
    hindiTitle: 'राहु केतु एवं शनि पूजा',
    category: 'dosh',
    categoryLabel: 'Dosh Shanti',
    summary:
      'Traditional Rahu, Ketu, and Shani Dosh Shanti puja performed with Vedic mantras and graha offerings.',
    ritualFocus:
      'Pacifying planetary afflictions of Rahu, Ketu, and Shani Dev through mandala sthapana, mantra jaap, and havan.',
    vidhiNotes: [
      'Sankalp with devotee name, gotra, and janma details',
      'Ganesh Pujan and Rahu-Ketu-Shani Mandala Sthapana',
      'Vedic Graha Shanti mantra jaap and traditional til/oil offerings',
      'Shanti Havan, Purnahuti, and final Aarti',
    ],
    image: '/assets/aistudio/image_f68f633f.png',
    imageAlt: 'Engraved silver Rahu-Ketu plates and Nag idols arranged inside yellow marigolds, rose petals, and white blossoms',
  },
  {
    id: 'tripindi-puja',
    number: '07',
    title: 'Tripindi Puja',
    hindiTitle: 'त्रिपिंडी पूजा',
    category: 'pitru',
    categoryLabel: 'Pitru & Shraddha',
    summary:
      'Vedic Tripindi Shraddha rituals performed with traditional procedures to offer prayers for departed ancestors.',
    ritualFocus:
      'Dedicated Pitru worship invoking Brahma, Vishnu, and Mahesh with traditional three-pind offerings.',
    vidhiNotes: [
      'Devotee Sankalp with ancestral lineage details',
      'Kushavarta Tirtha rituals and Brahma-Vishnu-Mahesh pujan',
      'Three-pind Shraddha offerings and Tarpan vidhi',
      'Closing prayers and blessings',
    ],
    image: '/assets/aistudio/image_fb6c8b3a.png',
    imageAlt: 'Three sacred Pind offerings placed on betel leaves with black sesame and white flowers for Tripindi Puja',
  },
  {
    id: 'navgraha-shanti',
    number: '08',
    title: 'Navgraha Shanti',
    hindiTitle: 'नवग्रह शांति',
    category: 'abhishek',
    categoryLabel: 'Jaap & Graha',
    summary:
      'Navgraha worship and traditional Vedic Shanti rituals for planetary harmony and peace.',
    ritualFocus:
      'Invoking all nine planetary deities on the Navgraha mandala with Vedic mantras and samidha havan.',
    vidhiNotes: [
      'Sankalp and Ganesh Pujan',
      'Navgraha Mandala Sthapana and Sodashopachara Pujan',
      'Vedic Navgraha mantra jaap and nine-wood Havan',
      'Purnahuti and final Aarti',
    ],
    image: '/assets/aistudio/image_95cb16d7.png',
    imageAlt: 'Nine traditional brass Navgraha planetary deity idols arranged on marigold petals in a puja thali',
  },
];

export interface VidhiStep {
  step: string;
  title: string;
  hindiTitle: string;
  description: string;
}

export const VIDHI_STEPS: VidhiStep[] = [
  {
    step: '01',
    title: 'Sankalp',
    hindiTitle: 'संकल्प',
    description:
      "Devotee's name, gotra, and purpose of puja are included in the formal Vedic Sankalp.",
  },
  {
    step: '02',
    title: 'Ganesh Pujan',
    hindiTitle: 'गणेश पूजन',
    description:
      'Invoking Lord Ganesha for auspicious beginnings before commencing the main ceremony.',
  },
  {
    step: '03',
    title: 'Mantra Jaap',
    hindiTitle: 'मंत्र जाप',
    description:
      'Traditional Vedic mantra chanting and deity worship conducted with prescribed rhythm.',
  },
  {
    step: '04',
    title: 'Havan',
    hindiTitle: 'हवन',
    description:
      'Sacred fire rituals with ghee, herbs, and samagri according to the specific puja.',
  },
  {
    step: '05',
    title: 'Aarti',
    hindiTitle: 'आरती',
    description:
      'Concluding Purnahuti, Aarti prayers, and spiritual blessings upon completion of the puja.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'location',
    question: 'Where is Trimbakeshwar Temple located?',
    answer:
      'Trimbakeshwar Temple is located in Trimbak near Nashik, Maharashtra, approximately 28 km from Nashik city.',
  },
  {
    id: 'pujas',
    question: 'Which pujas can be performed here?',
    answer:
      'Kaal Sarp Dosh Puja, Pitru Dosh Puja, Narayan Nagbali Puja, Mahamrityunjay Jaap, Mangal Dosh Puja, Rahu Ketu & Shani Puja, Tripindi Puja, and Navgraha Shanti.',
  },
  {
    id: 'booking',
    question: 'How can I book or enquire about a puja?',
    answer:
      'Use the Puja Enquiry form or the Google Maps location link in the Contact section on this website to arrange dates, timings, and samagri details.',
  },
  {
    id: 'video',
    question: 'Can I watch the Trimbakeshwar puja video?',
    answer:
      'Yes. Visit the Video section above to watch the embedded YouTube darshan and puja overview or open it directly on YouTube.',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gallery-1',
    src: '/assets/aistudio/image_39e9b5fd.png',
    alt: 'Shri Trimbakeshwar Mandir entrance decorated with marigold garlands',
  },
  {
    id: 'gallery-2',
    src: '/assets/aistudio/image_6054f6d2.png',
    alt: 'Rudra, Navgraha, Kaal Sarp Yog, Shodashmatrika, and Ganesh Mandal puja setup',
  },
  {
    id: 'gallery-3',
    src: '/assets/aistudio/image_c0892e9c.png',
    alt: 'Vedic puja altar with framed deities, copper kalash vessels, and marigold garlands',
  },
  {
    id: 'gallery-4',
    src: '/assets/aistudio/image_be65d6d1.png',
    alt: 'Devotee performing puja at decorated five-deity Vedic altar with Shivling and copper kalash',
  },
  {
    id: 'gallery-5',
    src: '/assets/aistudio/image_14ad963d.png',
    alt: 'Traditional puja altar decorated with orange gerbera flowers, white blossoms, and marigold offerings',
  },
  {
    id: 'gallery-6',
    src: '/assets/aistudio/image_462f9a25.png',
    alt: 'Pandit Ji guiding a couple during a Vedic ceremony with decorated kalash pots and mandalas',
  },
  {
    id: 'gallery-7',
    src: '/assets/aistudio/image_4be3ec89.png',
    alt: 'Vedic puja mandap with Om Namah Shivaya wall inscription, brass idols, and yellow marigolds',
  },
];
