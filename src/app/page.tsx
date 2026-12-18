import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { TariffSection } from "@/components/TariffSection";
import { TariffCalculator } from "@/components/TariffCalculator";
import { ServiceFactors } from "@/components/ServiceFactors";
import { OrderingSteps } from "@/components/OrderingSteps";
import { ServiceArea } from "@/components/ServiceArea";
import { FAQSection } from "@/components/FAQSection";
import { ContactCTA } from "@/components/ContactCTA";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="konten">
        <HeroSection />
        <TariffSection />
        <TariffCalculator />
        <ServiceFactors />
        <OrderingSteps />
        <ServiceArea />
        <FAQSection />
        <ContactCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
