import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Location from "@/components/Location";
import Products from "@/components/Products";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Location />
        <Products />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
