import Image from "next/image";
import { Award, CheckCircle, Users } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/ChatGPT Image Jan 28, 2026, 11_39_45 AM.png"
                alt="Société Mili Workshop"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--mili-black)]/60 to-transparent"></div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[var(--mili-red)] text-white p-6 rounded-lg shadow-xl">
              <div className="text-4xl mb-1">2026</div>
              <div className="text-sm">Lancement Avril</div>
            </div>
          </div>

          <div>
            <div className="inline-block bg-[var(--mili-red)]/10 text-[var(--mili-red)] px-4 py-2 rounded-full mb-4">
              <span className="text-sm">À propos de nous</span>
            </div>
            <h2 className="text-4xl md:text-5xl text-[var(--mili-black)] mb-6">
              Votre nouveau partenaire en accessoires automobiles
            </h2>
            <p className="text-[var(--mili-gray)] text-lg mb-6">
              Société Mili est une nouvelle entreprise qui ouvrira ses portes en avril 2026,
              spécialisée dans la distribution d&apos;accessoires et de consommables automobiles
              de haute qualité. Nous nous engageons à fournir des produits de marques reconnues
              pour répondre à tous vos besoins en entretien et réparation automobile.
            </p>
            <p className="text-[var(--mili-gray)] text-lg mb-8">
              Notre catalogue comprend les meilleures marques d&apos;huiles moteur (Castrol, Mobil,
              Total, Shell) et une gamme complète de pièces détachées et accessoires. Nous
              privilégions la qualité, la disponibilité rapide et un service client
              professionnel et personnalisé.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-[var(--mili-red)]/10 p-2 rounded-lg">
                  <CheckCircle className="text-[var(--mili-red)]" size={24} />
                </div>
                <div>
                  <h4 className="text-[var(--mili-black)] mb-1">Marques de confiance</h4>
                  <p className="text-[var(--mili-gray)]">
                    Partenariat avec les plus grandes marques du secteur automobile
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-[var(--mili-red)]/10 p-2 rounded-lg">
                  <Award className="text-[var(--mili-red)]" size={24} />
                </div>
                <div>
                  <h4 className="text-[var(--mili-black)] mb-1">Qualité garantie</h4>
                  <p className="text-[var(--mili-gray)]">
                    Produits certifiés et testés pour une fiabilité maximale
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-[var(--mili-red)]/10 p-2 rounded-lg">
                  <Users className="text-[var(--mili-red)]" size={24} />
                </div>
                <div>
                  <h4 className="text-[var(--mili-black)] mb-1">Équipe dynamique</h4>
                  <p className="text-[var(--mili-gray)]">
                    Conseil personnalisé et accompagnement sur tous vos besoins
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
