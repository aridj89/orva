import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle, Mail } from 'lucide-react';
import OrvaLogo from './OrvaLogo';
import { BRAND_INFO, DIVISIONS } from '../data/orvaData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-orva-espresso text-orva-cream border-t border-orva-caramel/25 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-20 pb-12">
        {/* Top CTA Banner */}
        <div className="bg-orva-chocolate border border-orva-caramel/30 p-8 sm:p-12 mb-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-orva-caramel block mb-2">
              {BRAND_INFO.slogan}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-orva-cream">
              Ready to Transform Ideas Into Experiences?
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 bg-orva-caramel text-orva-espresso hover:bg-orva-cream px-6 py-4 text-xs font-mono uppercase tracking-[0.22em] font-semibold transition-all"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 border border-orva-caramel/40 hover:border-orva-caramel bg-orva-espresso/60 px-6 py-4 text-xs font-mono uppercase tracking-[0.22em] text-orva-cream transition-all"
            >
              <MessageCircle className="w-4 h-4 text-orva-caramel" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-orva-caramel/20">
          {/* Col 1: Brand Identity */}
          <div className="lg:col-span-4 space-y-5">
            <OrvaLogo variant="light" size="md" showSlogan />
            <p className="text-sm text-orva-cream/75 leading-relaxed max-w-sm">
              {BRAND_INFO.subtitle}
            </p>
            <div className="pt-2 space-y-1.5 font-mono text-xs text-orva-caramel">
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-center gap-2 hover:text-orva-cream transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{BRAND_INFO.email}</span>
              </a>
              <p className="text-orva-cream/60">{BRAND_INFO.location}</p>
            </div>
          </div>

          {/* Col 2: Our Divisions */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-orva-caramel">
              Our Specialized Divisions
            </p>
            <ul className="space-y-3">
              {DIVISIONS.map((div) => (
                <li key={div.id}>
                  <Link
                    to={`/divisions?tab=${div.id}`}
                    className="group flex items-start justify-between p-3 bg-orva-chocolate/40 hover:bg-orva-chocolate border border-orva-caramel/15 hover:border-orva-caramel/45 transition-all"
                  >
                    <div>
                      <span className="font-mono text-[10px] text-orva-caramel mr-2">
                        {div.index}
                      </span>
                      <span className="font-serif text-lg text-orva-cream font-medium group-hover:text-orva-caramel transition-colors">
                        {div.name}
                      </span>
                      <p className="text-xs text-orva-cream/65 mt-0.5 line-clamp-1">
                        {div.services.map((s) => s.title).join(' • ')}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-orva-caramel shrink-0 mt-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation & Socials */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-orva-caramel mb-4">
                Navigation
              </p>
              <ul className="space-y-2.5 text-sm text-orva-cream/80">
                <li>
                  <Link to="/" onClick={scrollToTop} className="hover:text-orva-caramel transition-colors">
                    Homepage
                  </Link>
                </li>
                <li>
                  <Link to="/divisions" className="hover:text-orva-caramel transition-colors">
                    Our Divisions
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-orva-caramel transition-colors">
                    About ORVA
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" className="hover:text-orva-caramel transition-colors">
                    Portfolio Archive
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-orva-caramel transition-colors">
                    Contact & Booking
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-orva-caramel mb-4">
                Connect
              </p>
              <ul className="space-y-2.5 text-sm text-orva-cream/80">
                {BRAND_INFO.socials.map((soc) => (
                  <li key={soc.name}>
                    <a
                      href={soc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-orva-caramel transition-colors"
                    >
                      <span>{soc.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-orva-caramel" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-orva-cream/60">
          <p>© {new Date().getFullYear()} ORVA Official. All Rights Reserved. MEDIA • DEV • BABY.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="uppercase tracking-[0.22em] text-orva-caramel hover:text-orva-cream transition-colors"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
