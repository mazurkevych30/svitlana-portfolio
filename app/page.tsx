import About from "@/components/About";
import Gallery from "@/components/Gallery";
import HeroGrid from "@/components/HeroGrid";
import Pricing from "@/components/Pricing";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream text-dark">
      <section id="home" className="pt-8 pb-12 md:py-16 text-center">
        <div className="section-container flex flex-col items-center">
          <p className="uppercase tracking-widest text-xs md:text-sm text-chocolate mb-3">
            Birmingham & Staffordshire
          </p>
          <h1 className="text-[28px] md:text-5xl leading-tight max-w-2xl mb-6">
            Let’s create something great and beautiful together.
          </h1>
          <a
            href="#pricing"
            className="bg-terracotta text-milk-white px-8 py-3 rounded-full hover:opacity-90 transition cursor-pointer mb-8"
          >
            Book a Shoot
          </a>
        </div>

        <HeroGrid />
      </section>

      <About />
      <Gallery />
      <Pricing />
    </main>
  );
}
