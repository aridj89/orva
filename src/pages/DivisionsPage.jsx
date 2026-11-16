import React, { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import DivisionsShowcase from '../components/DivisionsShowcase';
import ContactSection from '../components/ContactSection';
import { DIVISIONS } from '../data/orvaData';

export default function DivisionsPage() {
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab');

  useEffect(() => {
    if (activeTab) {
      const target = document.getElementById(`division-${activeTab}`);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <main className="pt-20">
      {/* Page Masthead */}
      <section className="bg-orva-espresso text-orva-cream py-20 border-b border-orva-caramel/25">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-orva-caramel block mb-3">
            ORVA ARCHITECTURE • THREE SPECIALIZED UNIVERSES
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl text-orva-cream font-normal tracking-tight">
            Our Divisions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-orva-cream/80 max-w-2xl leading-relaxed">
            Each ORVA division operates with dedicated studio infrastructure and domain masters while
            sharing one uncompromising editorial identity.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {DIVISIONS.map((d) => (
              <Link
                key={d.id}
                to={`/divisions?tab=${d.id}`}
                className={`px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] border transition-all ${
                  activeTab === d.id
                    ? 'bg-orva-caramel text-orva-espresso border-orva-caramel font-semibold'
                    : 'bg-orva-chocolate/60 text-orva-cream border-orva-caramel/30 hover:border-orva-caramel'
                }`}
              >
                {d.index} / {d.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] border border-orva-caramel/40 text-orva-caramel hover:bg-orva-chocolate"
            >
              <span>Direct Inquiry</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <DivisionsShowcase />
      <ContactSection initialDivision={activeTab || 'media'} />
    </main>
  );
}
