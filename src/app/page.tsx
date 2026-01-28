import { Header } from "@/app/components/Header";
import { Hero } from "@/app/components/Hero";
import { About } from "@/app/components/About";
import { ProductsReal } from "@/app/components/ProductsReal";
import { WhyChooseUs } from "@/app/components/WhyChooseUs";
import { Contact } from "@/app/components/Contact";
import { Footer } from "@/app/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <ProductsReal />
        <WhyChooseUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
