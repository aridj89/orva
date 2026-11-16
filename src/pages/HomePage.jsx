import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import DivisionsShowcase from '../components/DivisionsShowcase';
import AboutSection from '../components/AboutSection';
import PortfolioSection from '../components/PortfolioSection';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  const [preferredInquiryDivision, setPreferredInquiryDivision] = useState('media');

  return (
    <main>
      <HeroSection
        onSelectDivision={(divId) => {
          setPreferredInquiryDivision(divId);
        }}
      />
      <DivisionsShowcase />
      <AboutSection showExtended />
      <PortfolioSection />
      <ContactSection initialDivision={preferredInquiryDivision} />
    </main>
  );
}
