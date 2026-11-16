import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PortfolioSection from '../components/PortfolioSection';
import ContactSection from '../components/ContactSection';

export default function PortfolioPage() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [category]);

  return (
    <main className="pt-20">
      <PortfolioSection initialCategory={category} />
      <ContactSection initialDivision={category !== 'all' ? category : 'media'} />
    </main>
  );
}
