"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-[var(--mili-red)]/10 text-[var(--mili-red)] px-4 py-2 rounded-full mb-4">
            <span className="text-sm">Contactez-nous</span>
          </div>
          <h2 className="text-4xl md:text-5xl text-[var(--mili-black)] mb-4">
            Prenons contact
          </h2>
          <p className="text-[var(--mili-gray)] text-lg max-w-2xl mx-auto">
            Une question ? Un devis ? Notre équipe est à votre disposition pour répondre
            à toutes vos demandes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-gradient-to-br from-[var(--mili-black)] to-[var(--mili-gray-dark)] rounded-2xl p-8 text-white h-full">
              <h3 className="text-3xl mb-6">Informations de contact</h3>
              <p className="text-gray-300 mb-8">
                N&apos;hésitez pas à nous contacter par téléphone, email ou en remplissant
                le formulaire ci-contre.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-[var(--mili-red)] p-3 rounded-lg">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="mb-1">Téléphone</h4>
                    <p className="text-gray-300">+216 71 234 567</p>
                    <p className="text-gray-300">+216 22 345 678</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-[var(--mili-red)] p-3 rounded-lg">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="mb-1">Email</h4>
                    <p className="text-gray-300">contact@societe-mili.fr</p>
                    <p className="text-gray-300">ventes@societe-mili.fr</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-[var(--mili-red)] p-3 rounded-lg">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="mb-1">Adresse</h4>
                    <p className="text-gray-300">123 Avenue de l&apos;Automobile</p>
                    <p className="text-gray-300">75001 Paris, France</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-700">
                <h4 className="mb-4">Horaires d&apos;ouverture</h4>
                <div className="space-y-2 text-gray-300">
                  <div className="flex justify-between">
                    <span>Lundi - Vendredi</span>
                    <span>8h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Samedi</span>
                    <span>9h00 - 13h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dimanche</span>
                    <span>Fermé</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-[var(--mili-black)] mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[var(--mili-red)] focus:outline-none focus:ring-2 focus:ring-[var(--mili-red)]/20 transition-colors"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[var(--mili-black)] mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[var(--mili-red)] focus:outline-none focus:ring-2 focus:ring-[var(--mili-red)]/20 transition-colors"
                  placeholder="votre.email@exemple.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-[var(--mili-black)] mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[var(--mili-red)] focus:outline-none focus:ring-2 focus:ring-[var(--mili-red)]/20 transition-colors"
                  placeholder="+216 22 345 678"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-[var(--mili-black)] mb-2">
                  Sujet *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[var(--mili-red)] focus:outline-none focus:ring-2 focus:ring-[var(--mili-red)]/20 transition-colors"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="devis">Demande de devis</option>
                  <option value="info">Demande d&apos;information</option>
                  <option value="produit">Question sur un produit</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-[var(--mili-black)] mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[var(--mili-red)] focus:outline-none focus:ring-2 focus:ring-[var(--mili-red)]/20 transition-colors resize-none"
                  placeholder="Décrivez votre demande..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitted}
                className="w-full bg-[var(--mili-red)] text-white px-8 py-4 rounded-lg hover:bg-[var(--mili-red-light)] transition-all transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitted ? (
                  <span>Message envoyé !</span>
                ) : (
                  <>
                    <span>Envoyer le message</span>
                    <Send size={20} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
