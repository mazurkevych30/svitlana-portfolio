import Image from "next/image";

const heroPhotos = [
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

const HeroGrid = () => {
  return (
    <div className="section-container grid grid-cols-2 md:grid-cols-4 md:grid-rows-2 md:h-125 gap-4">
      {heroPhotos.map((photo, ind) => (
        <div
          key={ind}
          className={`relative overflow-hidden rounded-2xl ${
            ind === 0
              ? "col-span-2 h-80 md:row-span-2 md:h-auto"
              : "h-48 md:h-auto"
          } ${ind >= 3 ? "hidden md:block" : ""}`}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            loading={ind === 0 ? "eager" : "lazy"}
            sizes={
              ind === 0
                ? "(max-width: 768px) 100vw, 560px"
                : "(max-width: 768px) 50vw, 280px"
            }
            className="object-cover object-top"
          />
        </div>
      ))}
    </div>
  );
};

export default HeroGrid;
