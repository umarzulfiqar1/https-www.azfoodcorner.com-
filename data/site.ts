export const site = {
  name: "AZ Food Corner",
  tagline: "Fast Delivery · Good Food · Great Mood",
  description:
    "Freshly baked pizzas, burgers, pasta, fries and refreshing beverages made with quality ingredients. Order online for fast delivery across Karachi.",
  logo: "https://res.cloudinary.com/dvyhnxnpq/image/upload/v1783198029/Logo_wiu5ll.jpg",
  phone: "03292020081",
  phoneHref: "tel:03292020081",
  email: "aliazharirfan18@gmail.com",
  hours: "4 PM – 3 AM",
  address: "AZ Food Corner, 757-C Central Commercial Area, Gulshan-e-Johar, Karachi",
  whatsapp: "https://wa.me/923292020081",
  socials: {
    facebook: "https://www.facebook.com/officialazfoodcorner/",
    instagram: "https://www.instagram.com/official_azfoodcorner/",
  },
  payments: ["VISA", "MC"],
  areaLabel: "Selected Area",
  searchPlaceholder: "Search for Maash Ki Daal...",
  footerCredit: {
    name: "Khubaib Shah",
    href: "https://www.thekhubaib.me",
  },
} as const;

export const heroSlides = [
  {
    src: "https://res.cloudinary.com/dvyhnxnpq/image/upload/v1785781988/shopes/azfoodcorner/Banner/lnjmttsb6nhijr7fytlw.webp",
    alt: "Fast delivery, good food, great mood — family, friends and pizza",
  },
  {
    src: "https://res.cloudinary.com/dvyhnxnpq/image/upload/v1783295390/banner-slider-3_igawmo.webp",
    alt: "Special offer — 10% off on every item",
  },
  {
    src: "https://res.cloudinary.com/dvyhnxnpq/image/upload/v1792971213/shopes/azfoodcorner/Banner/banner-slide.webp",
    alt: "Freshly baked hot pizzas — good food, good mood",
  },
];

export const faqs = [
  {
    q: "Do you deliver to my area?",
    a: "Yes, we deliver to most nearby neighborhoods in Gulshan-e-Johar and surrounding areas. Please check your address in the location selector.",
  },
  {
    q: "What are your delivery timings?",
    a: "We usually operate for fast delivery during our regular service hours. Please contact us for the latest updates.",
  },
  {
    q: "Can I order for a group or family deal?",
    a: "Absolutely. We offer family and combo deals that are perfect for sharing with friends or family.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We support cash on delivery and online payments for a smooth checkout experience.",
  },
];

export const privacyPolicy = {
  updated: "October 2026",
  intro:
    "At AZ Food Corner, we value your privacy and are committed to protecting your personal information while you order your favorite meals online.",
  sections: [
    {
      title: "What information we collect",
      body: "We collect your name, phone number, delivery address, order details, and payment information needed to prepare and deliver your order safely.",
    },
    {
      title: "How we use your information",
      body: "Your information is used to prepare orders, communicate with you, improve service quality, and prevent fraud and abuse.",
    },
    {
      title: "Sharing your information",
      body: "We do not sell your personal data. We may share limited information with trusted delivery and payment partners only to fulfill your order.",
    },
    {
      title: "Your choices",
      body: "You can contact us at any time if you want to review, update, or ask questions about your personal information.",
    },
  ],
};

export const deliveryAreas = [
  "Gulshan-e-Johar",
  "Gulistan-e-Johar",
  "Safoora",
  "Federal B Area",
  "North Nazimabad",
  "PECHS",
  "Bahadurabad",
  "DHA",
  "Clifton",
  "Malir",
];
