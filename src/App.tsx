import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FloatingContactActions } from './components/FloatingContactActions';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { VideoAndFaqSection } from './components/VideoAndFaqSection';
import { VidhiSection } from './components/VidhiSection';
import { PUJA_SERVICES } from './data/pujaData';

export default function App() {
  const [selectedPujaId, setSelectedPujaId] = useState<string>(PUJA_SERVICES[0].id);

  const handleSelectPujaForEnquiry = (pujaId: string) => {
    setSelectedPujaId(pujaId);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#2B1812]">
      <Header />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ServicesSection onSelectPujaForEnquiry={handleSelectPujaForEnquiry} />
        <VidhiSection />
        <GallerySection />
        <VideoAndFaqSection />
        <ContactSection selectedPujaId={selectedPujaId} />
      </main>
      <Footer />
      <FloatingContactActions />
    </div>
  );
}
