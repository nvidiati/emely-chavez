/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { ServicesSection } from './components/ServicesSection';
import { CredentialsAndContact } from './components/CredentialsAndContact';
import { FooterBanner } from './components/FooterBanner';

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>('sobre-mi');
  const [selectedService, setSelectedService] = useState<string>('');

  const handleJumpToChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    const el = document.getElementById('proyectos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForContact = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const el = document.getElementById('contactos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6] text-[#1F191A]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ShowcaseSection
          activeChapterId={activeChapterId}
          onSelectChapter={setActiveChapterId}
        />
        <ServicesSection
          onJumpToChapter={handleJumpToChapter}
          onSelectServiceForContact={handleSelectServiceForContact}
        />
        <CredentialsAndContact
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <FooterBanner />
    </div>
  );
}
