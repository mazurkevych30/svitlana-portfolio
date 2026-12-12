import Image from "next/image";

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-chocolate text-milk-white">
      <div className="section-container grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="relative h-80 md:h-135 rounded-2xl overflow-hidden">
          <Image
            src="/images/svitlana-about.webp"
            alt="Svitlana GN, portrait photographer in Birmingham and Staffordshire"
            fill
            sizes="(max-width: 768px) 100vw, 560px"
            className="object-cover"
          />
        </div>

        <div>
          <p className="uppercase tracking-widest text-xs md:text-sm text-nude-pink mb-3">
            About Me
          </p>
          <h2 className="mb-6">Hi, I’m Svitlana (Lana)</h2>

          <div className="space-y-4 text-light-beige mb-8 leading-relaxed">
            <p>
              I am a professional photographer serving Birmingham,
              Staffordshire, and surrounding areas. I specialise in
              sophisticated, timeless portrait, maternity, fashion, lifestyle,
              and branding photography tailored to your unique vision.
            </p>
            <p>
              Fluent in English, Ukrainian, and Russian, I create a relaxed and
              personalised experience so you feel completely confident in front
              of the camera.
            </p>
            <p>
              Looking for bespoke photography that captures your individuality?
              Get in touch to discuss your ideas and book your session.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-block bg-terracotta text-milk-white px-7 py-3 rounded-full hover:opacity-90 transition"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
