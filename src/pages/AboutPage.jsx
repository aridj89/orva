import React, { useEffect } from 'react';
import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection';

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main className="pt-20">
      <section className="bg-orva-espresso text-orva-cream py-20 border-b border-orva-caramel/25">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-orva-caramel block mb-3">
            THE ATELIER MANIFESTO
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl text-orva-cream font-normal tracking-tight">
            About ORVA
          </h1>
          <p className="mt-4 text-base sm:text-lg text-orva-cream/80 max-w-2xl leading-relaxed">
            Creative • Digital • Visual Experiences — built at the intersection of cinema production,
            software craft, and timeless family portraiture.
          </p>
        </div>
      </section>

      <AboutSection showExtended />
      <ContactSection />
    </main>
  );
}
