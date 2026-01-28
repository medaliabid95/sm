import type { ReactNode } from "react";
import { ShieldCheck, Package, DollarSign, Headphones } from "lucide-react";

interface FeatureProps {
  icon: ReactNode;
  title: string;
  description: string;
}

function Feature({ icon, title, description }: FeatureProps) {
  return (
    <div className="text-center">
      <div className="bg-[var(--mili-red)] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
        {icon}
      </div>
      <h3 className="text-2xl text-[var(--mili-black)] mb-3">{title}</h3>
      <p className="text-[var(--mili-gray)] text-lg">{description}</p>
    </div>
  );
}

export function WhyChooseUs() {
  const features = [
    {
      icon: <ShieldCheck className="text-white" size={36} />,
      title: "Produits de Qualité",
      description:
        "Nous sélectionnons uniquement des produits certifiés et conformes aux normes les plus strictes.",
    },
    {
      icon: <Package className="text-white" size={36} />,
      title: "Large Gamme",
      description:
        "Un catalogue complet pour répondre à tous vos besoins en accessoires automobiles.",
    },
    {
      icon: <DollarSign className="text-white" size={36} />,
      title: "Prix Compétitifs",
      description:
        "Des tarifs adaptés pour les professionnels et les particuliers avec un excellent rapport qualité-prix.",
    },
    {
      icon: <Headphones className="text-white" size={36} />,
      title: "Service Professionnel",
      description:
        "Une équipe dédiée pour vous conseiller et vous accompagner dans vos choix.",
    },
  ];

  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-[var(--mili-red)]/10 text-[var(--mili-red)] px-4 py-2 rounded-full mb-4">
            <span className="text-sm">Pourquoi nous choisir</span>
          </div>
          <h2 className="text-4xl md:text-5xl text-[var(--mili-black)] mb-4">
            Nos engagements pour votre satisfaction
          </h2>
          <p className="text-[var(--mili-gray)] text-lg max-w-2xl mx-auto">
            Société Mili s&apos;engage à vous offrir le meilleur service et les meilleurs
            produits du marché.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <Feature
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl text-[var(--mili-red)] mb-2">500+</div>
            <div className="text-[var(--mili-gray)]">Produits disponibles</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl text-[var(--mili-red)] mb-2">10+</div>
            <div className="text-[var(--mili-gray)]">Marques partenaires</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl text-[var(--mili-red)] mb-2">Avril</div>
            <div className="text-[var(--mili-gray)]">Ouverture 2026</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl text-[var(--mili-red)] mb-2">100%</div>
            <div className="text-[var(--mili-gray)]">Qualité garantie</div>
          </div>
        </div>
      </div>
    </section>
  );
}
