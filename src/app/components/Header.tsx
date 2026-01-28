"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[var(--mili-black)] shadow-lg"
          : "bg-[var(--mili-black)]/90 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 bg-[var(--mili-red)] rounded flex items-center justify-center">
              <span className="text-white text-xl">SM</span>
            </div>
            <span className="text-white text-xl">Société Mili</span>
          </button>

          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-white hover:text-[var(--mili-red)] transition-colors"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-white hover:text-[var(--mili-red)] transition-colors"
            >
              À propos
            </button>
            <button
              onClick={() => scrollToSection("products")}
              className="text-white hover:text-[var(--mili-red)] transition-colors"
            >
              Produits
            </button>
            <button
              onClick={() => scrollToSection("why-us")}
              className="text-white hover:text-[var(--mili-red)] transition-colors"
            >
              Pourquoi nous
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-[var(--mili-red)] text-white px-6 py-2 rounded hover:bg-[var(--mili-red-light)] transition-colors"
            >
              Contact
            </button>
          </nav>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Ouvrir le menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col space-y-4">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-white hover:text-[var(--mili-red)] transition-colors text-left"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-white hover:text-[var(--mili-red)] transition-colors text-left"
            >
              À propos
            </button>
            <button
              onClick={() => scrollToSection("products")}
              className="text-white hover:text-[var(--mili-red)] transition-colors text-left"
            >
              Produits
            </button>
            <button
              onClick={() => scrollToSection("why-us")}
              className="text-white hover:text-[var(--mili-red)] transition-colors text-left"
            >
              Pourquoi nous
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-[var(--mili-red)] text-white px-6 py-2 rounded hover:bg-[var(--mili-red-light)] transition-colors text-left"
            >
              Contact
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
