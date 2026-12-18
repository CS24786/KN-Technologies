import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { CompanyOverviewSection } from './components/CompanyOverviewSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FounderProfileSection } from './components/FounderProfileSection';
import { HeroSection } from './components/HeroSection';
import { LeadershipSection } from './components/LeadershipSection';
import { BrandLoader } from './components/motion/BrandLoader';
import { CustomCursor } from './components/motion/CustomCursor';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseAndTechSection } from './components/WhyChooseAndTechSection';
import { SERVICES, buildWhatsAppUrl } from './data/companyData';
import { usePrefersReducedMotion, useSmoothScroll } from './lib/motion';

export function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const reducedMotion = usePrefersReducedMotion();

  useSmoothScroll(reducedMotion);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB] text-[#071A36]">
      <BrandLoader />
      <CustomCursor />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <FounderProfileSection />
        <CompanyOverviewSection />
        <ServicesSection onSelectService={setSelectedService} />
        <ProjectsSection />
        <WhyChooseAndTechSection />
        <ProcessSection />
        <LeadershipSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <Footer />

      {/* Mobile-first floating WhatsApp button for QR-code visitors */}
      <a
        href={buildWhatsAppUrl('Hello Hamza Nawaz, I would like to discuss a software project with KN Technologies.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Hamza Nawaz on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#168BFF] hover:bg-[#1455C0] text-white font-semibold text-sm shadow-xl shadow-[#071A36]/30 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:hidden"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

export default App;
