import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PhotoStrip from "@/components/PhotoStrip";
import PriceList from "@/components/PriceList";
import OurBarbers from "@/components/OurBarbers";
import HaircutGallery from "@/components/HaircutGallery";
import About from "@/components/About";
import TrustSection from "@/components/TrustSection";
import BeforeAfter from "@/components/BeforeAfter";
import WhyChoose from "@/components/WhyChoose";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Location from "@/components/Location";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PhotoStrip />
        <PriceList />
        <OurBarbers />
        <HaircutGallery />
        <About />
        <TrustSection />
        <BeforeAfter />
        <WhyChoose />
        <Testimonials />
        <FAQ />
        <Location />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
