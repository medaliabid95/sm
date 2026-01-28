"use client";

import { ChevronDown } from "lucide-react";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "url(\"/ChatGPT Image Jan 28, 2026, 11_39_45 AM.png\")",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--mili-black)] via-[var(--mili-black)]/80 to-[var(--mili-red)]/30"></div>
      </div>

      <div className="container mx-auto px-4 z-10 text-white">
        <div className="max-w-3xl">
          <div className="mb-6">
            <div className="inline-block bg-[var(--mili-red)] px-4 py-2 rounded-full mb-4">
              <span className="text-sm">Ouverture Avril 2026</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl mb-6">Société Mili</h1>
          <p className="text-2xl md:text-3xl mb-4 text-[var(--mili-gray-light)]">
            Votre partenaire en accessoires automobiles
          </p>
          <p className="text-lg md:text-xl mb-8 text-gray-300 max-w-2xl">
            Nouvelle entreprise spécialisée dans la distribution de pièces détachées et
            consommables automobiles des plus grandes marques. Castrol, Mobil, Total,
            Shell, Bosch et bien d&apos;autres.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={scrollToContact}
              className="bg-[var(--mili-red)] text-white px-8 py-4 rounded-lg hover:bg-[var(--mili-red-light)] transition-all transform hover:scale-105 shadow-lg"
            >
              Demander un devis
            </button>
            <button
              onClick={scrollToContact}
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg hover:bg-white/20 transition-all border border-white/30"
            >
              Nous contacter
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <ChevronDown className="text-white animate-bounce" size={32} />
      </div>
    </section>
  );
}
