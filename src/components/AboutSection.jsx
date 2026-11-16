import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Compass, Award, Sparkles, ArrowUpRight } from 'lucide-react';
import { ABOUT_CONTENT, COLOR_PALETTE } from '../data/orvaData';
import OrvaLogo from './OrvaLogo';

export default function AboutSection({ showExtended = false }) {
  return (
    <section
      id="about"
      className="relative bg-orva-cream text-orva-espresso py-24 md:py-32 border-b border-orva-chocolate/15 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Masthead */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-orva-chocolate/20">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-orva-mocha block mb-3">
              About ORVA • Brand Manifesto
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-orva-espresso max-w-3xl leading-[1.03]">
              {ABOUT_CONTENT.storyTitle}
            </h2>
          </div>

          <div className="shrink-0">
            <OrvaLogo variant="dark" size="sm" showSlogan />
          </div>
        </div>

        {/* 1. Brand Story + 2. Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 my-16 items-stretch">
          {/* Brand Story Column */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-orva-linen border border-orva-chocolate/15 p-8 sm:p-11">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-orva-mocha block mb-4">
                01 // THE ORVA BRAND STORY
              </span>
              <p className="font-serif text-2xl sm:text-3xl text-orva-chocolate leading-snug mb-6">
                “{ABOUT_CONTENT.storyLead}”
              </p>
              <div className="space-y-4 text-base text-orva-espresso/80 leading-relaxed">
                {ABOUT_CONTENT.storyParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-orva-chocolate/15 grid grid-cols-3 gap-4">
              <div>
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-orva-chocolate">
                  03
                </span>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-orva-espresso/70 mt-1">
                  Specialized Divisions
                </p>
              </div>
              <div>
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-orva-chocolate">
                  250+
                </span>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-orva-espresso/70 mt-1">
                  Bespoke Commissions
                </p>
              </div>
              <div>
                <span className="font-serif text-3xl sm:text-4xl font-semibold text-orva-chocolate">
                  100%
                </span>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-orva-espresso/70 mt-1">
                  In-House Craftsmanship
                </p>
              </div>
            </div>
          </div>

          {/* Our Vision & Mission Cards (Dark Chocolate & Espresso contrast) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex-1 bg-orva-chocolate text-orva-cream p-8 sm:p-9 border border-orva-caramel/30 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-orva-caramel">
                  02 // OUR VISION
                </span>
                <Eye className="w-5 h-5 text-orva-caramel" />
              </div>
              <p className="font-serif text-2xl sm:text-[26px] leading-snug text-orva-cream">
                {ABOUT_CONTENT.vision}
              </p>
              <div className="mt-6 pt-4 border-t border-orva-caramel/20 font-mono text-[10px] uppercase tracking-[0.2em] text-orva-caramel/80">
                Creative • Digital • Visual Experiences
              </div>
            </div>

            <div className="flex-1 bg-orva-espresso text-orva-cream p-8 sm:p-9 border border-orva-caramel/30 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-orva-caramel">
                  03 // OUR MISSION
                </span>
                <Compass className="w-5 h-5 text-orva-caramel" />
              </div>
              <p className="font-serif text-2xl sm:text-[26px] leading-snug text-orva-cream">
                {ABOUT_CONTENT.mission}
              </p>
              <div className="mt-6 pt-4 border-t border-orva-caramel/20 font-mono text-[10px] uppercase tracking-[0.2em] text-orva-caramel/80">
                MEDIA • DEV • BABY
              </div>
            </div>
          </div>
        </div>

        {/* 3. Our Creative Approach (4-Step Editorial Matrix) */}
        <div className="my-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-orva-mocha block mb-2">
                04 // METHODOLOGY
              </span>
              <h3 className="font-serif text-3xl sm:text-5xl text-orva-espresso">
                Our Creative Approach
              </h3>
            </div>
            <p className="text-sm text-orva-espresso/75 max-w-md">
              A disciplined four-stage process applied across studio broadcast, software
              architecture, and fine-art portrait photography.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-orva-chocolate/20">
            {ABOUT_CONTENT.approachSteps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-7 sm:p-8 bg-orva-linen hover:bg-orva-sand/60 border-r border-b border-orva-chocolate/20 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-orva-mocha px-2.5 py-1 bg-orva-cream border border-orva-chocolate/15">
                      Phase {item.step}
                    </span>
                    <span className="font-serif italic text-2xl text-orva-cinnamon">
                      0{idx + 1}
                    </span>
                  </div>
                  <h4 className="font-serif text-2xl text-orva-espresso font-semibold mb-3">
                    {item.title}
                  </h4>
                  <p className="text-sm text-orva-espresso/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-orva-chocolate/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-orva-mocha">
                  <span>ORVA Standard</span>
                  <span>→</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. Why Choose ORVA? (Dark Chocolate Showcase Block) */}
        <div className="bg-orva-chocolate text-orva-cream p-8 sm:p-12 lg:p-16 border border-orva-caramel/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-orva-espresso border border-orva-caramel/35">
                <Award className="w-3.5 h-3.5 text-orva-caramel" />
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-orva-caramel">
                  THE DISTINCTION
                </span>
              </div>
              <h3 className="font-serif text-4xl sm:text-5xl text-orva-cream leading-tight">
                Why Choose ORVA?
              </h3>
              <p className="text-sm sm:text-base text-orva-cream/80 leading-relaxed">
                Clients choose ORVA when generic templates, rushed studio turnarounds, or
                disconnected freelancers are no longer enough. We build enduring assets and priceless
                memories.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 bg-orva-caramel text-orva-espresso hover:bg-orva-cream px-6 py-3.5 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all"
                >
                  <span>Schedule a Private Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ABOUT_CONTENT.whyChooseUs.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="p-6 bg-orva-espresso/85 border border-orva-caramel/25 hover:border-orva-caramel transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-orva-caramel">0{idx + 1}</span>
                    <Sparkles className="w-4 h-4 text-orva-caramel" />
                  </div>
                  <h4 className="font-serif text-2xl text-orva-cream font-medium mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-orva-cream/75 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Optional Extended Palette & Design DNA Strip */}
        {showExtended && (
          <div className="mt-16 pt-12 border-t border-orva-chocolate/20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-orva-mocha block mb-2">
                  ATELIER AESTHETIC SYSTEM
                </span>
                <h3 className="font-serif text-3xl text-orva-espresso">
                  The ORVA Chromatic Signature
                </h3>
              </div>
              <p className="font-mono text-xs text-orva-espresso/70">
                Warm Espresso, Chocolate, Mocha, Cinnamon, Caramel & Cream
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {COLOR_PALETTE.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="border border-orva-chocolate/20 bg-orva-linen p-3 flex flex-col justify-between"
                >
                  <div
                    className="h-20 w-full border border-black/10 mb-3"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <p className="font-serif text-base font-semibold text-orva-espresso">
                    {swatch.name}
                  </p>
                  <p className="font-mono text-xs text-orva-mocha mt-0.5">{swatch.hex}</p>
                  <p className="text-[11px] text-orva-espresso/65 mt-1">{swatch.role}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
