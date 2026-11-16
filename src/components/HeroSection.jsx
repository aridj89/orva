import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  ArrowDownRight,
  Mic,
  Code2,
  Sparkles,
  CheckCircle2,
  Compass,
  Mail,
} from 'lucide-react';
import OrvaLogo from './OrvaLogo';
import { BRAND_INFO, DIVISIONS } from '../data/orvaData';

const divisionIconMap = {
  media: Mic,
  dev: Code2,
  baby: Sparkles,
};

export default function HeroSection({ onSelectDivision }) {
  const [activeCard, setActiveCard] = useState('media');
  const currentDivision = DIVISIONS.find((d) => d.id === activeCard) || DIVISIONS[0];

  const scrollToElement = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-orva-espresso text-orva-cream pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden border-b border-orva-caramel/20"
    >
      {/* Subtle Architectural Grid & Ambient Visual Layer */}
      <div className="absolute inset-0 bg-editorial-grid-dark pointer-events-none opacity-80" />

      {/* Dynamic Ambient Division Backdrop Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentDivision.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 0.16, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src={currentDivision.heroImage}
            alt=""
            className="w-full h-full object-cover object-center filter contrast-110 saturate-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-orva-espresso via-orva-espresso/85 to-orva-espresso" />
        </motion.div>
      </AnimatePresence>

      {/* Warm Ambient Radial Glows */}
      <div
        className="absolute -top-40 right-1/4 w-[520px] h-[520px] rounded-full pointer-events-none blur-[150px] opacity-25"
        style={{ background: 'radial-gradient(circle, #A66A4E 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-10 w-[460px] h-[460px] rounded-full pointer-events-none blur-[140px] opacity-20"
        style={{ background: 'radial-gradient(circle, #783F2B 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Masthead Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-orva-caramel/20"
        >
          <div className="flex items-center gap-4">
            <OrvaLogo variant="light" size="sm" />
            <span className="hidden sm:inline-block h-4 w-[1px] bg-orva-caramel/30" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-orva-caramel">
              {BRAND_INFO.slogan}
            </span>
          </div>

          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-orva-cream/70">
            <span className="inline-block w-2 h-2 rounded-full bg-orva-caramel animate-pulse" />
            <span>Three Specialized Universes • One Signature</span>
          </div>
        </motion.div>

        {/* Main Hero Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-16">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 mb-6 border border-orva-caramel/35 bg-orva-chocolate/60">
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-orva-caramel">
                  ORVA CREATIVE HOUSE — EST. ATELIER
                </span>
              </div>

              <h1 className="font-serif text-5xl sm:text-7xl lg:text-[5.4rem] font-normal leading-[0.98] tracking-tight text-orva-cream">
                Ideas Into{' '}
                <span className="italic font-normal text-orva-caramel">Experiences.</span>
              </h1>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-4 flex flex-col justify-between space-y-6"
          >
            <p className="text-base sm:text-lg text-orva-cream/80 font-light leading-relaxed border-l-2 border-orva-caramel pl-5">
              {BRAND_INFO.subtitle}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToElement('divisions')}
                className="group inline-flex items-center gap-3 bg-orva-caramel text-orva-espresso hover:bg-orva-cream px-6 py-4 text-xs font-mono uppercase tracking-[0.22em] font-semibold transition-all duration-300"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Our World</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <Link
                to="/contact"
                onClick={(e) => {
                  const contactEl = document.getElementById('contact');
                  if (contactEl) {
                    e.preventDefault();
                    contactEl.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="group inline-flex items-center gap-3 border border-orva-caramel/45 bg-orva-chocolate/40 hover:bg-orva-chocolate text-orva-cream px-6 py-4 text-xs font-mono uppercase tracking-[0.22em] transition-all duration-300"
              >
                <Mail className="w-4 h-4 text-orva-caramel" />
                <span>Contact Us</span>
                <ArrowUpRight className="w-4 h-4 text-orva-caramel group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Three Large Interactive Cards for ORVA MEDIA, ORVA DEV, ORVA BABY */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-orva-caramel">
              Select a Division to Preview Universe
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-orva-cream/60">
              01 MEDIA — 02 DEV — 03 BABY
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {DIVISIONS.map((division, idx) => {
              const Icon = divisionIconMap[division.id] || Sparkles;
              const isSelected = activeCard === division.id;

              return (
                <motion.article
                  key={division.id}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.25 + idx * 0.12 }}
                  onMouseEnter={() => setActiveCard(division.id)}
                  onClick={() => setActiveCard(division.id)}
                  className={`group relative flex flex-col justify-between overflow-hidden border transition-all duration-500 cursor-pointer ${
                    isSelected
                      ? 'bg-orva-chocolate border-orva-caramel shadow-2xl shadow-black/50 -translate-y-1'
                      : 'bg-orva-espresso/90 border-orva-caramel/25 hover:border-orva-caramel/60 hover:bg-orva-chocolate/60'
                  }`}
                >
                  {/* Card Top Image Strip with Editorial Overlay */}
                  <div className="relative h-56 overflow-hidden border-b border-orva-caramel/20">
                    <img
                      src={division.heroImage}
                      alt={division.name}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      loading="eager"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-orva-espresso via-orva-espresso/45 to-transparent" />

                    {/* Top Index & Code */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-3 py-1 bg-orva-espresso/90 border border-orva-caramel/40 font-mono text-[11px] uppercase tracking-[0.22em] text-orva-caramel">
                        {division.code}
                      </span>
                      <div
                        className={`w-9 h-9 flex items-center justify-center border transition-colors ${
                          isSelected
                            ? 'bg-orva-caramel text-orva-espresso border-orva-caramel'
                            : 'bg-orva-espresso/80 text-orva-caramel border-orva-caramel/35'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Division Name Overlay */}
                    <div className="absolute bottom-4 left-5 right-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-orva-caramel mb-1">
                        Division {division.index}
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl text-orva-cream font-semibold tracking-wide">
                        {division.name}
                      </h2>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                    <div>
                      <p className="font-serif italic text-lg text-orva-caramel mb-2">
                        {division.tagline}
                      </p>
                      <p className="text-sm text-orva-cream/80 leading-relaxed">
                        {division.summary}
                      </p>

                      {/* 4 Specialized Services List */}
                      <ul className="mt-5 pt-5 border-t border-orva-caramel/15 grid grid-cols-2 gap-2.5">
                        {division.services.map((srv) => (
                          <li
                            key={srv.code}
                            className="flex items-center gap-2 text-xs text-orva-cream/90"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-orva-caramel shrink-0" />
                            <span className="truncate">{srv.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="pt-4 border-t border-orva-caramel/20 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectDivision) {
                            onSelectDivision(division.id);
                          }
                          scrollToElement(`division-${division.id}`);
                        }}
                        className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-orva-caramel hover:text-orva-cream transition-colors"
                      >
                        <span>Enter {division.shortName}</span>
                        <ArrowDownRight className="w-4 h-4" />
                      </button>

                      <Link
                        to={`/divisions?tab=${division.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-orva-caramel/30 hover:border-orva-caramel text-[10px] font-mono uppercase tracking-[0.18em] text-orva-cream/85 hover:text-orva-caramel transition-colors"
                      >
                        <span>Full Dossier</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
