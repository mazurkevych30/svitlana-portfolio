import { Check, Shirt, MapPin, Camera } from "lucide-react";

import { pricingPackages, includedInEverySession } from "@/data/pricing";

const iconMap = {
  outfit: Shirt,
  location: MapPin,
  posing: Camera,
};

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="py-16 md:py-24 bg-chocolate text-milk-white"
    >
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <p className="uppercase tracking-widest text-xs md:text-sm text-nude-pink mb-3">
            Sessions
          </p>
          <h2 className="mb-4">Packages & Pricing</h2>
          <p className="text-sm text-light-beige mb-3">
            Every session includes:
          </p>
          <ul className="flex flex-wrap justify-center gap-2 md:gap-3">
            {includedInEverySession.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <li
                  key={item.label}
                  className="flex items-center gap-2 text-xs md:text-sm bg-dark/50 text-cream border border-nude-pink/30 px-4 py-1.5 rounded-full"
                >
                  <Icon
                    className="w-4 h-4 text-nude-pink shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {pricingPackages.map((pkg) => (
            <article
              key={pkg.id}
              className={`relative rounded-2xl p-6 md:p-8 flex flex-col justify-between transition 
                ${
                  pkg.popular
                    ? "bg-milk-white text-dark border-2 border-nude-pink shadow-xl"
                    : "bg-dark/60 text-cream border border-nude-pink/20"
                }`}
            >
              {pkg.popular && (
                <span className="absolute  -top-3.5 left-1/2 -translate-x-1/2 bg-terracotta text-milk-white text-xs uppercase tracking-wider px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="mb-2">{pkg.name}</h3>
                <p
                  className={`text-3xl md:text-4xl font-semibold mb-4 
                    ${pkg.popular ? "text-terracotta" : "text-nude-pink"}`}
                >
                  {pkg.price}
                </p>
                <p
                  className={`text-sm mb-6 ${pkg.popular ? "text-cool-gray" : "text-light-beige"}`}
                >
                  {pkg.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          pkg.popular ? "text-terracotta" : "text-nude-pink"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className={`w-full text-center py-3 rounded-full text-sm font-medium transition
                    ${
                      pkg.popular
                        ? "bg-terracotta text-milk-white hover:opacity-90"
                        : "bg-cream text-dark hover:bg-nude-pink"
                    }
                `}
              >
                Book This Session
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
