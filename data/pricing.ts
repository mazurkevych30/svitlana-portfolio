export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export const pricingPackages: PricingPackage[] = [
  {
    id: "essential",
    name: "Essential Session",
    price: "£165",
    description:
      "Ideal for expressive portraits, personal branding, or refreshing your social media.",
    features: [
      "Up to 1.5 hours on location",
      "100+ high-res images",
      "15 professionally edited photos",
      "Posing & styling guidance",
      "Private online gallery",
    ],
  },
  {
    id: "signature",
    name: "Signature Editorial",
    price: "£215",
    description:
      "Extended creative session with multiple outfits and locations for a richer story.",
    features: [
      "Up to 2.5 hours on location or studio",
      "150+ high-res images",
      "25 professionally edited photos",
      "2–3 outfit changes",
      "Location scouting & moodboard",
    ],
    popular: true,
  },
  {
    id: "all-inclusive",
    name: "All-Inclusive Studio",
    price: "£290",
    description:
      "Complete magazine-style experience with professional hair, makeup, and studio lighting.",
    features: [
      "2h professional makeup & hairstyling",
      "Up to 2 hours studio shoot",
      "25 professionally edited photos",
      "Full studio lighting setup",
      "Priority 5-day delivery",
    ],
  },
];

export interface IncludedItem {
  label: string;
  icon: "outfit" | "location" | "posing";
}

export const includedInEverySession: IncludedItem[] = [
  { label: "Outfit guidance", icon: "outfit" },
  { label: "Help choosing the perfect location", icon: "location" },
  { label: "Professional posing guidance", icon: "posing" },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "How do I schedule a session and how does payment work?",
    answer:
      "Simply get in touch via the contact form, Instagram, or WhatsApp with your preferred date and shoot idea, and I will find the best available time slot for you. To secure your date, a 50% non-refundable deposit via bank transfer is required, with the remaining balance due on the day of your photoshoot.",
  },
  {
    question: "Do you shoot only in Birmingham?",
    answer:
      "I am based in Birmingham and regularly work across Stafford, Staffordshire, and the wider West Midlands. I am also happy to travel further afield upon request—just let me know your preferred location when booking.",
  },
  {
    question: "How long does the editing take?",
    answer:
      "Turnaround time depends on the volume of footage and the number of images selected for retouching, typically taking between 3 and 14 working days (7–10 days on average). If you need your photos sooner or would like to choose the images for editing yourself, please let me know before your session.",
  },
  {
    question: "Can I add extra hours or additional edited photos?",
    answer:
      "Yes, of course. You can extend your session with an additional shooting hour for £140 or order extra professionally retouched photographs at £5 per image.",
  },
  {
    question: "Do you offer a loyalty discount for returning clients?",
    answer:
      "Yes! Book two sessions within 12 months and receive £25 off your second shoot. Returning clients also receive a little extra gift as a thank you for your continued trust.",
  },
  {
    question: "Can I keep my photographs private?",
    answer:
      "By booking a session, you agree that selected images may be featured in my portfolio and on social media. However, I completely respect your privacy—simply let me know before your shoot, and your gallery will remain strictly confidential.",
  },
];
