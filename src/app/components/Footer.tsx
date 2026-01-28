"use client";

import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[var(--mili-black)] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-[var(--mili-red)] rounded flex items-center justify-center">
                <span className="text-white text-xl">SM</span>
              </div>
              <span className="text-xl">Société Mili</span>
            </div>
            <p className="text-gray-400 mb-4">
              Votre partenaire de confiance pour tous vos besoins en accessoires automobiles.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="bg-[var(--mili-gray-dark)] p-2 rounded hover:bg-[var(--mili-red)] transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-[var(--mili-gray-dark)] p-2 rounded hover:bg-[var(--mili-red)] transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="bg-[var(--mili-gray-dark)] p-2 rounded hover:bg-[var(--mili-red)] transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="bg-[var(--mili-gray-dark)] p-2 rounded hover:bg-[var(--mili-red)] transition-colors"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg mb-4">Liens Rapides</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("hero")}
                  className="text-gray-400 hover:text-[var(--mili-red)] transition-colors"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-gray-400 hover:text-[var(--mili-red)] transition-colors"
                >
                  À propos
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("products")}
                  className="text-gray-400 hover:text-[var(--mili-red)] transition-colors"
                >
                  Produits
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-400 hover:text-[var(--mili-red)] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg mb-4">Nos Produits</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Huiles Moteur</li>
              <li>Radiateurs</li>
              <li>Durites & Flexibles</li>
              <li>Filtres</li>
              <li>Liquides de Refroidissement</li>
              <li>Accessoires Auto</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-gray-400">
                <Phone size={18} className="mt-1 flex-shrink-0" />
                <div>
                  <div>+216 71 234 567</div>
                  <div>+216 22 345 678</div>
                </div>
              </li>
              <li className="flex items-start space-x-2 text-gray-400">
                <Mail size={18} className="mt-1 flex-shrink-0" />
                <div>contact@societe-mili.fr</div>
              </li>
              <li className="flex items-start space-x-2 text-gray-400">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <div>
                  123 Avenue de l&apos;Automobile
                  <br />
                  75001 Paris, France
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Société Mili. Tous droits réservés.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-[var(--mili-red)] transition-colors">
              Mentions légales
            </a>
            <a href="#" className="hover:text-[var(--mili-red)] transition-colors">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-[var(--mili-red)] transition-colors">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
