import HeroGrid from "@/components/HeroGrid";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center bg-cream text-dark">
      <p className="uppercase tracking-widest text-sm text-chocolate mb-3">
        Birmingham & Staffordshire
      </p>
      <h1 className="mb-6">Svitlana GN Photography</h1>
      <button className="bg-terracotta text-milk-white px-8 py-3 rounded-full hover:opacity-90 transition cursor-pointer">
        Enter Site
      </button>
      <HeroGrid />
    </main>
  );
}
