import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const division = searchParams.get('division') || 'media';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [division]);

  return (
    <main className="pt-20">
      <ContactSection initialDivision={division} />
    </main>
  );
}
