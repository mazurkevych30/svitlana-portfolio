export interface GalleryPhoto {
  id: number;
  src: string;
  alt: string;
  category: "Portrait & Fashion" | "Lifestyle & Branding" | "Maternity";
}

export const galleryCategories = [
  "All",
  "Portrait & Fashion",
  "Lifestyle & Branding",
  "Maternity",
] as const;

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 1,
    src: "/images/gallery-1.webp",
    alt: "Editorial fashion portrait in studio",
    category: "Portrait & Fashion",
  },
  {
    id: 2,
    src: "/images/gallery-2.webp",
    alt: "Artistic pearl top studio portrait",
    category: "Portrait & Fashion",
  },
  {
    id: 3,
    src: "/images/gallery-3.webp",
    alt: "Vibrant pink sporty fashion photoshoot",
    category: "Portrait & Fashion",
  },
  {
    id: 4,
    src: "/images/gallery-4.webp",
    alt: "Moody dark background studio portrait",
    category: "Portrait & Fashion",
  },
  {
    id: 5,
    src: "/images/gallery-5.webp",
    alt: "Timeless maternity photoshoot in white dress",
    category: "Maternity",
  },
  {
    id: 6,
    src: "/images/gallery-6.webp",
    alt: "Personal branding photoshoot with laptop",
    category: "Lifestyle & Branding",
  },
  {
    id: 7,
    src: "/images/hero-1.webp",
    alt: "Outdoor portrait photography in Birmingham",
    category: "Portrait & Fashion",
  },
  {
    id: 8,
    src: "/images/hero-2.webp",
    alt: "Natural light portrait session in Staffordshire",
    category: "Lifestyle & Branding",
  },
  {
    id: 9,
    src: "/images/hero-3.webp",
    alt: "Editorial maternity photoshoot in the West Midlands",
    category: "Maternity",
  },
  {
    id: 10,
    src: "/images/hero-4.webp",
    alt: "Personal branding photography in Birmingham",
    category: "Lifestyle & Branding",
  },
  {
    id: 11,
    src: "/images/hero-5.webp",
    alt: "Lifestyle portrait photography by Svitlana GN",
    category: "Lifestyle & Branding",
  },
];

export interface HeroPhoto {
  id: number;
  src: string;
  alt: string;
}

export const heroPhotos: HeroPhoto[] = [
  {
    id: 1,
    src: "/images/hero-1.webp",
    alt: "Outdoor portrait photography in Birmingham",
  },
  {
    id: 2,
    src: "/images/hero-2.webp",
    alt: "Natural light portrait session in Staffordshire",
  },
  {
    id: 3,
    src: "/images/hero-3.webp",
    alt: "Editorial maternity photoshoot in the West Midlands",
  },
  {
    id: 4,
    src: "/images/hero-4.webp",
    alt: "Personal branding photography in Birmingham",
  },
  {
    id: 5,
    src: "/images/hero-5.webp",
    alt: "Lifestyle portrait photography by Svitlana GN",
  },
];
