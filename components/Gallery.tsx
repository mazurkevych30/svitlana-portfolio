"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryCategories, galleryPhotos } from "@/data/gallery";

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredPhotos =
    activeCategory === "All"
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === activeCategory);

  return (
    <section id="gallery" className="section-container py-16 md:py-24 ">
      {/* section text  */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="uppercase tracking-widest text-xs md:text-sm text-chocolate mb-3">
          Portfolio
        </p>
        <h2 className="mb-4">Selected Works</h2>
        <p className="hidden md:block text-cool-gray">
          Explore a curated collection of portrait, fashion, lifestyle, and
          maternity sessions captured across Birmingham and Staffordshire.
        </p>
      </div>

      <div className="flex overflow-x-auto md:flex-wrap md:justify-center gap-3 mb-10 pb-2 scrollbar-none">
        {galleryCategories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2.5 rounded-full text-sm shrink-0 whitespace-nowrap transition cursor-pointer ${
              activeCategory === category
                ? "bg-terracotta text-milk-white"
                : "bg-milk-white text-chocolate hover:bg-light-beige"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 scrollbar-none md:block md:columns-3 md:space-y-4 md:overflow-visible">
        {filteredPhotos.map((photo) => (
          <div
            key={photo.id}
            className="w-[80%] sm:w-[45%] md:w-full snap-center shrink-0 break-inside-avoid overflow-hidden rounded-2xl"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={800}
              height={1200}
              sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 400px"
              className="w-full h-96 md:h-auto object-cover object-top hover:scale-105 transition duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
