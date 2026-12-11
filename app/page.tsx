import HeroGrid from "@/components/HeroGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream text-dark">
      <section className="py-12 md:py-16 text-center">
        <div className="section-container flex flex-col items-center">
          <p className="uppercase tracking-widest text-sm text-chocolate mb-3">
            Birmingham & Staffordshire
          </p>
          <h1 className="mb-6">Svitlana GN Photography</h1>
          <a
            href="#about"
            className="bg-terracotta text-milk-white px-8 py-3 rounded-full hover:opacity-90 transition cursor-pointer mb-10"
          >
            Enter Site
          </a>
        </div>

        <HeroGrid />
      </section>
    </main>
  );
}
