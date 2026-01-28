"use client";

import Image from "next/image";
import { useState } from "react";
import Slider from "react-slick";

interface Product {
  id: number;
  name: string;
  brand: string;
  category: string;
  image: string;
  description: string;
  price: number;
}

export function ProductsReal() {
  const [activeCategory, setActiveCategory] = useState("all");

  const products: Product[] = [
    {
      id: 1,
      name: "Edge 5W-30",
      brand: "Castrol",
      category: "huiles",
      image:
        "https://images.unsplash.com/photo-1762604462421-fff920b0c418?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbW90aXZlJTIwb2lsJTIwYm90dGxlc3xlbnwxfHx8fDE3Njk1Mjc1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Huile moteur synthétique haute performance 5W-30",
      price: 129,
    },
    {
      id: 2,
      name: "Mobil 1 ESP 5W-30",
      brand: "Mobil",
      category: "huiles",
      image:
        "https://images.unsplash.com/photo-1762604462421-fff920b0c418?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbW90aXZlJTIwb2lsJTIwYm90dGxlc3xlbnwxfHx8fDE3Njk1Mjc1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Protection optimale pour moteurs essence et diesel",
      price: 145,
    },
    {
      id: 3,
      name: "Quartz 9000 5W-40",
      brand: "Total",
      category: "huiles",
      image:
        "https://images.unsplash.com/photo-1762604462421-fff920b0c418?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbW90aXZlJTIwb2lsJTIwYm90dGxlc3xlbnwxfHx8fDE3Njk1Mjc1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Huile synthétique pour tous types de conduite",
      price: 118,
    },
    {
      id: 4,
      name: "Helix Ultra 5W-40",
      brand: "Shell",
      category: "huiles",
      image:
        "https://images.unsplash.com/photo-1762604462421-fff920b0c418?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbW90aXZlJTIwb2lsJTIwYm90dGxlc3xlbnwxfHx8fDE3Njk1Mjc1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Technologie PurePlus pour une propreté maximale",
      price: 156,
    },
    {
      id: 5,
      name: "Filtre à huile Premium",
      brand: "Bosch",
      category: "filtres",
      image:
        "https://images.unsplash.com/photo-1588294020274-1e23a4815b72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjByYWRpYXRvciUyMG1lY2hhbmljfGVufDF8fHx8MTc2OTU5Mzk3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Filtration optimale pour prolonger la vie du moteur",
      price: 35,
    },
    {
      id: 6,
      name: "Filtre à air",
      brand: "Mann-Filter",
      category: "filtres",
      image:
        "https://images.unsplash.com/photo-1588294020274-1e23a4815b72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjByYWRpYXRvciUyMG1lY2hhbmljfGVufDF8fHx8MTc2OTU5Mzk3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Protection efficace contre les particules",
      price: 29,
    },
    {
      id: 7,
      name: "Filtre à carburant",
      brand: "Mahle",
      category: "filtres",
      image:
        "https://images.unsplash.com/photo-1588294020274-1e23a4815b72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjByYWRpYXRvciUyMG1lY2hhbmljfGVufDF8fHx8MTc2OTU5Mzk3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Qualité OEM pour une performance optimale",
      price: 42,
    },
    {
      id: 8,
      name: "Antigel -37°C",
      brand: "Motul",
      category: "liquides",
      image:
        "https://images.unsplash.com/photo-1612544148747-f82f236d8ed1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB3aW5kc2hpZWxkJTIwd2FzaGVyJTIwZmx1aWR8ZW58MXx8fHwxNzY5NTk0NjY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Liquide de refroidissement protection antigel -37°C",
      price: 25,
    },
    {
      id: 9,
      name: "Liquide de frein DOT 4",
      brand: "Bosch",
      category: "liquides",
      image:
        "https://images.unsplash.com/photo-1612544148747-f82f236d8ed1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB3aW5kc2hpZWxkJTIwd2FzaGVyJTIwZmx1aWR8ZW58MXx8fHwxNzY5NTk0NjY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Point d'ébullition élevé pour une sécurité maximale",
      price: 32,
    },
    {
      id: 10,
      name: "Lave-glace concentré",
      brand: "Total",
      category: "liquides",
      image:
        "https://images.unsplash.com/photo-1612544148747-f82f236d8ed1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB3aW5kc2hpZWxkJTIwd2FzaGVyJTIwZmx1aWR8ZW58MXx8fHwxNzY5NTk0NjY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Nettoyage efficace pare-brise -20°C",
      price: 18,
    },
    {
      id: 11,
      name: "Tapis auto universels",
      brand: "Michelin",
      category: "accessoires",
      image:
        "https://images.unsplash.com/photo-1744532850573-dc2a49ec7eaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBmbG9vciUyMG1hdHMlMjBjYXJwZXR8ZW58MXx8fHwxNzY5NTk0NjY2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Tapis caoutchouc résistants toutes saisons",
      price: 79,
    },
    {
      id: 12,
      name: "Support téléphone magnétique",
      brand: "Belkin",
      category: "accessoires",
      image:
        "https://images.unsplash.com/photo-1764347923709-fc48487f2486?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBwaG9uZSUyMGhvbGRlciUyMG1vdW50fGVufDF8fHx8MTc2OTU5NDY2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Support smartphone avec fixation ventilation",
      price: 45,
    },
    {
      id: 13,
      name: "Adaptateur Bluetooth",
      brand: "Anker",
      category: "accessoires",
      image:
        "https://images.unsplash.com/photo-1645575205773-6514860cd97d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVldG9vdGglMjBjYXIlMjBhZGFwdGVyfGVufDF8fHx8MTc2OTU5NDY2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Port Bluetooth audio mains libres",
      price: 55,
    },
    {
      id: 14,
      name: "Parfum habitacle",
      brand: "Areon",
      category: "accessoires",
      image:
        "https://images.unsplash.com/photo-1762306857976-cbc8d774f628?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBhaXIlMjBmcmVzaGVuZXIlMjBhY2Nlc3Nvcmllc3xlbnwxfHx8fDE3Njk1OTQ2Njd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Désodorisant longue durée vanille",
      price: 22,
    },
    {
      id: 15,
      name: "Housses de siège",
      brand: "Carpoint",
      category: "accessoires",
      image:
        "https://images.unsplash.com/photo-1631598830190-c99c46ab5e54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBzZWF0JTIwY292ZXJzJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY5NTk0NjY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Protection siège universelle tissu premium",
      price: 95,
    },
    {
      id: 16,
      name: "Chargeur USB rapide",
      brand: "Anker",
      category: "accessoires",
      image:
        "https://images.unsplash.com/photo-1737309469386-68fb1499a8c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBjaGFyZ2VyJTIwdXNiJTIwY2FibGV8ZW58MXx8fHwxNzY5NTk0NjY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Chargeur voiture 2 ports USB-C Quick Charge",
      price: 65,
    },
    {
      id: 17,
      name: "Kit de nettoyage",
      brand: "Turtle Wax",
      category: "accessoires",
      image:
        "https://images.unsplash.com/photo-1761934657948-708146148588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBjbGVhbmluZyUyMHByb2R1Y3RzfGVufDF8fHx8MTc2OTU5NDY2OHww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Shampoing cire et produits entretien",
      price: 72,
    },
  ];

  const categories = [
    { id: "all", name: "Tous les produits" },
    { id: "huiles", name: "Huiles moteur" },
    { id: "filtres", name: "Filtres" },
    { id: "liquides", name: "Liquides" },
    { id: "accessoires", name: "Accessoires auto" },
  ];

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((product) => product.category === activeCategory);

  const brands = [
    {
      name: "Mobil",
      logo: "https://logodix.com/logo/83114.jpg",
    },
    {
      name: "TotalEnergies",
      logo: "https://d11o8pt3cttu38.cloudfront.net/wp-content/uploads/2021/08/logo-square-large-without-background-totalenergies.png",
    },
    {
      name: "Castrol",
      logo: "https://e7.pngegg.com/pngimages/389/402/png-clipart-castrol-logo-brand-motor-oil-oil-miscellaneous-text-thumbnail.png",
    },
    {
      name: "Bosch",
      logo: "https://www.citypng.com/public/uploads/preview/bosch-white-logo-free-png-701751694709015zgzeerwbm3.png",
    },
  ];

  const brandSlides = brands.length >= 6 ? brands : [...brands, ...brands, ...brands];

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 3000,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block bg-[var(--mili-red)]/10 text-[var(--mili-red)] px-4 py-2 rounded-full mb-4">
            <span className="text-sm">Nos Produits</span>
          </div>
          <h2 className="text-4xl md:text-5xl text-[var(--mili-black)] mb-4">
            Catalogue de produits de qualité
          </h2>
          <p className="text-[var(--mili-gray)] text-lg max-w-2xl mx-auto">
            Découvrez notre sélection de produits des plus grandes marques automobiles
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-lg transition-all ${
                activeCategory === category.id
                  ? "bg-[var(--mili-red)] text-white shadow-lg transform scale-105"
                  : "bg-white text-[var(--mili-gray)] hover:bg-gray-100"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 overflow-hidden"
            >
              <div className="h-48 overflow-hidden bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={640}
                  height={480}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="text-[var(--mili-red)] text-sm mb-1">
                  {product.brand}
                </div>
                <h3 className="text-lg text-[var(--mili-black)] mb-2">
                  {product.name}
                </h3>
                <p className="text-[var(--mili-gray)] text-sm mb-4">
                  {product.description}
                </p>
                <div className="text-[var(--mili-black)] text-lg font-semibold">
                  {product.price.toLocaleString("fr-TN")} DT
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-16 bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-center text-2xl text-[var(--mili-black)] mb-8">
            Nos marques partenaires
          </h3>
          <Slider {...sliderSettings}>
            {brandSlides.map((brand, index) => (
              <div key={`${brand.name}-${index}`} className="px-4">
                <div className="flex items-center justify-center h-20 bg-gray-50 rounded-lg border-2 border-gray-200 hover:border-[var(--mili-red)] transition-colors px-4">
                  <Image
                    src={brand.logo}
                    alt={`Logo ${brand.name}`}
                    width={160}
                    height={80}
                    className="h-12 w-auto object-contain"
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>

        <div className="bg-gradient-to-r from-[var(--mili-black)] to-[var(--mili-gray-dark)] rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl mb-4">
            Besoin d&apos;un produit spécifique ?
          </h3>
          <p className="text-lg mb-6 text-gray-300">
            Contactez-nous pour obtenir un devis personnalisé ou pour toute demande particulière.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById("contact");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-[var(--mili-red)] text-white px-8 py-3 rounded-lg hover:bg-[var(--mili-red-light)] transition-all transform hover:scale-105 shadow-lg"
          >
            Demander un devis
          </button>
        </div>
      </div>
    </section>
  );
}
