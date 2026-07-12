export const siteConfig = {
  name: "Crystal Shine Car Wash",
  shortName: "Crystal Shine",
  tagline: "Premium Car Wash & Detailing Services",
  description:
    "Keeping your vehicle spotless with professional care and premium products.",
  url: "https://www.crystalshinecarwash.com",
  phone: "+1 (555) 234-7890",
  phoneHref: "tel:+15552347890",
  email: "hello@crystalshinecarwash.com",
  whatsappNumber: "15552347890",
  address: {
    line1: "482 Riverside Drive",
    city: "Austin",
    state: "TX",
    zip: "73301",
    country: "USA",
    full: "482 Riverside Drive, Austin, TX 73301",
    mapEmbedSrc:
      "https://maps.google.com/maps?q=Austin%2C%20TX%2073301&t=&z=13&ie=UTF8&iwloc=&output=embed",
  },
  hours: [
    { day: "Monday – Friday", time: "7:00 AM – 8:00 PM" },
    { day: "Saturday", time: "8:00 AM – 7:00 PM" },
    { day: "Sunday", time: "9:00 AM – 5:00 PM" },
  ],
  social: {
    facebook: "https://facebook.com/crystalshinecarwash",
    instagram: "https://instagram.com/crystalshinecarwash",
    twitter: "https://twitter.com/crystalshinecw",
    youtube: "https://youtube.com/@crystalshinecarwash",
  },
  rating: { value: 4.9, count: 1284 },
  stats: [
    { label: "Cars Washed", value: 10000, suffix: "+" },
    { label: "Years Experience", value: 8, suffix: "" },
    { label: "Customer Satisfaction", value: 98, suffix: "%" },
  ],
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
] as const;

export const footerLegalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
] as const;
