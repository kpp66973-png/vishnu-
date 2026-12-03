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
    featured: true,
  },
  {
    id: 'narayan-nagbali',
    number: '02',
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
    image: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_3.57.33_PM_d66676ef.jpeg',
    imageAlt: 'Devotees performing Narayan Nagbali Puja with copper kalash vessels and Vedic mandalas at Trimbakeshwar',
  },
  {
    id: 'tripindi-shraddha',
    number: '03',
    title: 'Tripindi Shraddha',
    hindiTitle: 'त्रिपिंडी श्राद्ध',
    category: 'pitru',
    categoryLabel: 'Pitru & Shraddha',
    summary:
      'Vedic Shraddha rituals performed with traditional procedures to offer prayers for departed ancestors.',
    ritualFocus:
      'Dedicated Pitru worship invoking Brahma, Vishnu, and Mahesh with traditional pind offerings.',
    vidhiNotes: [
      'Devotee Sankalp with ancestral lineage details',
      'Kushavarta Tirtha rituals and Brahma-Vishnu-Mahesh pujan',
      'Three-pind Shraddha offerings and Tarpan vidhi',
      'Closing prayers and blessings',
    ],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_3.57.23_PM_ada30dee.jpeg',
    imageAlt: 'Three sacred Pind offerings placed on betel leaves with black sesame and white flowers for Tripindi Shraddha',
  },
  {
    id: 'rudrabhishek',
    number: '04',
    title: 'Rudrabhishek',
    hindiTitle: 'रुद्राभिषेक',
    category: 'abhishek',
    categoryLabel: 'Abhishek & Jaap',
    summary:
      'Traditional Lord Shiva Abhishek accompanied by continuous Vedic Rudra mantras.',
    ritualFocus:
      'Sacred Panchamrit and holy water Abhishek offered to Lord Shiva with Rudrashtadhyayi chanting.',
    vidhiNotes: [
      'Ganesh and Gauri-Shankar Pujan with Sankalp',
      'Panchamrit, milk, and sacred water Abhishek',
      'Rudrashtadhyayi mantra recitation and Bilva Patra archana',
      'Shiva Aarti and Prasad distribution',
    ],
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
  },
  {
    id: 'navgraha-shanti',
    number: '06',
    title: 'Navgraha Shanti',
    hindiTitle: 'नवग्रह शांति',
    category: 'abhishek',
    categoryLabel: 'Abhishek & Jaap',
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
  },
  {
    id: 'mahamrityunjay-jaap',
    number: '07',
    title: 'Mahamrityunjay Jaap Puja',
    hindiTitle: 'महामृत्युंजय जाप पूजा',
    category: 'abhishek',
    categoryLabel: 'Abhishek & Jaap',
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
    image: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_3.57.23_PM__1__e6202eac.jpeg',
    imageAlt: 'Traditional Mahamrityunjay Puja altar at Trimbakeshwar with Shiva Parivar frame, copper kalash, marigold garlands, and ritual offerings',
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
      'Kaal Sarp Dosh Puja, Narayan Nagbali, Tripindi Shraddha, Rudrabhishek, Mangal Dosh Puja, Navgraha Shanti, and other traditional Vedic ceremonies.',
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

export type GalleryCategory = 'all' | 'temple' | 'ceremony' | 'offerings';

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  alt: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'temple-uttar-mahadwar',
    src: '/assets/aistudio/20261124_164650.jpg_3945dab6.jpeg',
    title: 'Shri Trimbakeshwar Mandir Entrance',
    category: 'temple',
    categoryLabel: 'Temple & Darshan',
    caption: 'Adya Jyotirlinga Uttar Mahadwar adorned with fresh marigold garlands reading Har Har Mahadev.',
    alt: 'Main stone entrance of Adya Jyotirlinga Shri Trimbakeshwar Mandir decorated with orange and yellow marigold garlands',
  },
  {
    id: 'jyotirlinga-darshan',
    src: '/assets/aistudio/IMG-20260714-WA0003.jpg_18e5e75b.jpeg',
    title: 'Trimbakeshwar Jyotirlinga Shringar',
    category: 'temple',
    categoryLabel: 'Temple & Darshan',
    caption: 'Sacred Jyotirlinga decorated with silver mukut, bilva leaves, marigold garlands, and brass aarti lamps.',
    alt: 'Trimbakeshwar Jyotirlinga adorned with silver crown, marigold garlands, bilva leaves, and brass oil lamps',
  },
  {
    id: 'trishul-temple-courtyard',
    src: '/assets/aistudio/Screenshot_20261007_195254_Instagram.jpg_7c3cd2bf.jpeg',
    title: 'Temple Shikhara & Trishul Stambha',
    category: 'temple',
    categoryLabel: 'Temple & Darshan',
    caption: 'Ancient carved black-basalt temple architecture with the ceremonial Trishul and Damaru in the courtyard.',
    alt: 'Carved black stone exterior of Trimbakeshwar Temple with a traditional painted Trishul and Damaru pillar in front',
  },
  {
    id: 'mandap-kaal-sarp-vidhi',
    src: '/assets/aistudio/20260814_093310_1d9b9bfb.jpg',
    title: 'Kaal Sarp Yog & Ganesh Mandal',
    category: 'ceremony',
    categoryLabel: 'Puja Ceremonies',
    caption: 'Vedic mandap setup featuring Kaal Sarp Yog Mandal, Shodashmatrika Mandal, and Ganesh Mandal with devotees.',
    alt: 'Pandit guiding devotees in front of traditional Kaal Sarp Yog, Shodashmatrika, and Ganesh Mandal altars',
  },
  {
    id: 'kalash-navgraha-sankalp',
    src: '/assets/aistudio/20260812_102937_b3d296cb.jpg',
    title: 'Kalash Sthapana & Navgraha Altar',
    category: 'ceremony',
    categoryLabel: 'Puja Ceremonies',
    caption: 'Copper kalash pots with mango leaves, coconut, and Navgraha mandala prepared for Vedic Sankalp.',
    alt: 'Devotees performing puja beside copper kalash vessels, lit brass diya, and Navgraha mandala setup',
  },
  {
    id: 'pandit-devotee-ritual',
    src: '/assets/aistudio/20260614_125035_2bf28efa.jpg',
    title: 'Vedic Mantra & Sankalp Vidhi',
    category: 'ceremony',
    categoryLabel: 'Puja Ceremonies',
    caption: 'Guided puja ceremony with devotees seated before the sacred deity frames and copper offerings.',
    alt: 'Pandit Ji in yellow and maroon ceremonial attire conducting Vedic rituals with devotees at the altar',
  },
  {
    id: 'silver-nag-marigold-thali',
    src: '/assets/aistudio/20260614_123521_ab510fbd.jpg',
    title: 'Nag Devata Silver Offerings',
    category: 'offerings',
    categoryLabel: 'Nag & Kalash Offerings',
    caption: 'Traditional silver Nag idols arranged over akshata rice grains and circled with yellow marigolds.',
    alt: 'Silver Nag serpent idols arranged on rice grains bordered by fresh yellow marigold flowers on a puja thali',
  },
  {
    id: 'rahu-ketu-silver-plates',
    src: '/assets/aistudio/20260818_151655_5b25ad48.jpg',
    title: 'Rahu-Ketu & Nag Samagri Thali',
    category: 'offerings',
    categoryLabel: 'Nag & Kalash Offerings',
    caption: 'Silver Nag idols and engraved Rahu-Ketu plates arranged among marigolds, rose petals, and white blossoms.',
    alt: 'Silver Nag figures and engraved plates nestled inside yellow marigold, rose petals, and white blossoms',
  },
  {
    id: 'silver-nag-magenta-petals',
    src: '/assets/aistudio/20260711_154315_7ddf2acb.jpg',
    title: 'Kaal Sarp Shanti Thali Preparation',
    category: 'offerings',
    categoryLabel: 'Nag & Kalash Offerings',
    caption: 'Ceremonial silver Nag offerings arranged with purple flower petals and akshata for Dosh Shanti.',
    alt: 'Puja thali containing silver Nag offerings arranged around magenta flower petals and white rice grains',
  },
  {
    id: 'brass-thali-nag-offerings',
    src: '/assets/aistudio/20261121_114050_6b56c258.jpg',
    title: 'Brass Thali Floral Archana',
    category: 'offerings',
    categoryLabel: 'Nag & Kalash Offerings',
    caption: 'Silver Nag idols placed upright in a gleaming brass puja thali filled with pink and white petals.',
    alt: 'Brass puja thali filled with pink and white flower petals and upright silver Nag offerings',
  },
];

