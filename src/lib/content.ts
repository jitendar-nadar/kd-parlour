/** Studio copy, prices, and contact details. Change these before publishing. */
export const studio = {
  name: "Kaldhar",
  mark: "Ka",
  tagline: "Signature beauty studio",
  owner: "Kalaiarasi",
  place: "Valliyur, Tamil Nadu",
  area: "Tirunelveli district and surrounding areas",
  established: "2026",
  phoneDisplay: "+91 90000 00000",
  phoneTel: "+919000000000",
  email: "kalai@gmail.com",
  /**
   * WhatsApp number, digits only, with country code.
   * Example: "919000000000". Leave blank to hide the WhatsApp button.
   */
  whatsapp: "",
  address: ["Valliyur", "Tamil Nadu"],
  mapNote: "Based in Valliyur. Salon services, bridal makeup, and the earlier beauty work across Tirunelveli district and surrounding areas. Imitation jewellery sale and rental are a separate business, shown on this site.",
  hours: [
    { days: "Tuesday – Friday", time: "10:00 – 20:00" },
    { days: "Saturday – Sunday", time: "09:00 – 20:00" },
    { days: "Monday", time: "Closed" },
  ],
};

export const marquee = [
  "Bridal makeup",
  "Normal makeup",
  "Makeover",
  "Imitation jewellery sale",
  "Imitation jewellery rental",
  "Hair colour",
  "Signature facial",
  "Mehendi",
  "Nail atelier",
  "Brow shaping",
  "Party makeup",
  "Hair cut",
];

export type Service = {
  name: string;
  time: string;
  price: string;
  note: string;
  image: string;
};

export const services: Service[] = [
  {
    name: "Bridal makeup",
    time: "3 hr",
    price: "from ₹18,000",
    note: "One morning bride. The trial locks the lip and the eye.",
    image: "/images/bridal-look.jpg",
  },
  {
    name: "Normal makeup",
    time: "By appointment",
    price: "On request",
    note: "Everyday and occasion makeup, kept close to your own face.",
    image: "/images/hero-portrait.jpg",
  },
  {
    name: "Makeover",
    time: "By appointment",
    price: "On request",
    note: "A fuller change of makeup for a function, a photograph, or a day out.",
    image: "/images/makeup-detail.jpg",
  },
  {
    name: "Party makeup",
    time: "75 min",
    price: "₹3,500",
    note: "Skin that still looks like skin, and a lip that lasts through dinner.",
    image: "/images/makeup-detail.jpg",
  },
  {
    name: "Signature facial",
    time: "60 min",
    price: "₹1,800",
    note: "Cleanse, massage, and a mask chosen for the skin in the chair.",
    image: "/images/facial-ritual.jpg",
  },
  {
    name: "Hair cut & finish",
    time: "45 min",
    price: "₹900",
    note: "Cut to the way the hair falls, then styled for how you wear it.",
    image: "/images/hair-styling.jpg",
  },
  {
    name: "Colour & gloss",
    time: "2.5 hr",
    price: "from ₹4,500",
    note: "A patch test first. We will decline a shade that will not suit you.",
    image: "/images/hair-styling.jpg",
  },
  {
    name: "Mehendi",
    time: "from 90 min",
    price: "from ₹2,500",
    note: "A bridal arm, or a single guest hand. Come with clean, dry skin.",
    image: "/images/mehendi-hands.jpg",
  },
  {
    name: "Nail atelier",
    time: "50 min",
    price: "₹1,200",
    note: "Shape, cuticle, and a polish closer to skin than to neon.",
    image: "/images/nail-atelier.jpg",
  },
  {
    name: "Brow shaping",
    time: "20 min",
    price: "₹250",
    note: "Mapped, then threaded. Nothing extra is taken off.",
    image: "/images/hero-portrait.jpg",
  },
];

export type JewelleryItem = {
  name: string;
  time: string;
  price: string;
  note: string;
};

export const jewellery: JewelleryItem[] = [
  {
    name: "Imitation jewellery sale",
    time: "To buy",
    price: "On request",
    note: "Imitation jewellery available to buy. Ask for the piece, the price, and a viewing.",
  },
  {
    name: "Imitation jewellery rental",
    time: "For the day",
    price: "On request",
    note: "Imitation jewellery rented for the day and returned after.",
  },
];

export const faqs = [
  {
    question: "Where is Kaldhar based?",
    answer:
      "Kaldhar is based in Valliyur, Tamil Nadu, and takes salon, makeup, and bridal bookings across Tirunelveli district and surrounding areas.",
  },
  {
    question: "Do you offer bridal makeup and salon services?",
    answer:
      "Yes. Bridal makeup, normal makeup, makeovers, party makeup, facials, hair, mehendi, nails, and brow shaping are booked as salon and makeup services.",
  },
  {
    question: "Is imitation jewellery part of bridal makeup?",
    answer:
      "No. Imitation jewellery sale and rental are a separate business, shown on this website and booked on their own.",
  },
  {
    question: "Can I buy or rent imitation jewellery in Valliyur?",
    answer:
      "Yes. Ask for imitation jewellery sale or rental, then email or call the studio to confirm.",
  },
  {
    question: "Which day is the salon closed?",
    answer: "Monday is closed. Bookings are taken from Tuesday to Sunday.",
  },
];

export const packages = [
  {
    name: "Tuesday glow",
    detail: "Signature facial and brow shaping, booked as one sitting.",
    price: "₹2,200",
    time: "80 min",
    featured: false,
  },
  {
    name: "Evening edit",
    detail: "Party makeup with a wash and a finish of the hair.",
    price: "₹4,800",
    time: "2 hr",
    featured: true,
  },
  {
    name: "Wedding morning",
    detail: "Bridal makeup, hair, and mehendi. The trial is booked on its own.",
    price: "₹28,000",
    time: "from 5 hr",
    featured: false,
  },
  {
    name: "Makeover",
    detail: "A full makeup look for a function, booked on its own or with normal makeup.",
    price: "On request",
    time: "By appointment",
    featured: false,
  },
];

export const quotes = [
  {
    text: "The lip from the trial was the lip on the wedding morning. That is rarer than it should be.",
    name: "Meera S.",
  },
  {
    text: "They talked me out of going lighter. The colour still looks like my hair.",
    name: "Ananya K.",
  },
  {
    text: "Threading and a facial, and I was out in an hour. The room stays calm, even on a Saturday.",
    name: "Riya D.",
  },
];

export const gallery = [
  {
    src: "/images/hero-portrait.jpg",
    alt: "Salon makeup look with soft glam and loose dark waves, from Kaldhar in Valliyur",
    caption: "Soft glam",
    ratio: "3 / 4",
  },
  {
    src: "/images/nail-atelier.jpg",
    alt: "Nude-rose manicure resting on warm ivory marble",
    caption: "Nail atelier",
    ratio: "1 / 1",
  },
  {
    src: "/images/hair-styling.jpg",
    alt: "Glossy dark hair being styled with a round brush",
    caption: "Hair finish",
    ratio: "4 / 3",
  },
  {
    src: "/images/bridal-look.jpg",
    alt: "Bridal makeup portrait with a gold maang tikka and a rose lip, from Kaldhar",
    caption: "Bridal",
    ratio: "3 / 4",
  },
  {
    src: "/images/makeup-detail.jpg",
    alt: "A warm rose lipstick being applied with a fine brush",
    caption: "Lip colour",
    ratio: "4 / 3",
  },
  {
    src: "/images/mehendi-hands.jpg",
    alt: "Hands with fresh bridal mehendi and a thin gold bangle",
    caption: "Mehendi",
    ratio: "3 / 4",
  },
  {
    src: "/images/parlour-interior.jpg",
    alt: "Salon interior with blush velvet chairs and brass mirrors at Kaldhar in Valliyur",
    caption: "The room",
    ratio: "16 / 9",
  },
  {
    src: "/images/facial-ritual.jpg",
    alt: "A jade roller facial in the cream salon chair",
    caption: "Facial",
    ratio: "4 / 3",
  },
];
