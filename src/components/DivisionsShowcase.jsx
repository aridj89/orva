import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Mic,
  Radio,
  Camera,
  Film,
  Globe,
  Smartphone,
  Cpu,
  Layers,
  Heart,
  Sparkles,
  Users,
  BookOpen,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Terminal,
  Sliders,
} from 'lucide-react';
import { DIVISIONS } from '../data/orvaData';

const mediaIcons = [Mic, Radio, Camera, Film];
const devIcons = [Globe, Smartphone, Cpu, Layers];
const babyIcons = [Heart, Sparkles, Users, BookOpen];

export default function DivisionsShowcase() {
  const mediaDiv = DIVISIONS[0];
  const devDiv = DIVISIONS[1];
  const babyDiv = DIVISIONS[2];

  const [selectedSuiteIdx, setSelectedSuiteIdx] = useState(0);
  const [selectedLayerIdx, setSelectedLayerIdx] = useState(0);
  const [selectedSanctuaryIdx, setSelectedSanctuaryIdx] = useState(0);

  return (
    <div id="divisions" className="relative">
      {/* Division Navigation Sticky Ribbon */}
      <div className="bg-orva-chocolate text-orva-cream border-b border-orva-caramel/25 py-5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-orva-caramel">
              Our Divisions
            </span>
            <span className="text-orva-caramel/40">—</span>
            <span className="font-serif italic text-lg text-orva-cream/90">
              Three Specialized Worlds, One Unmistakable Standard
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {DIVISIONS.map((div) => (
              <a
                key={div.id}
                href={`#division-${div.id}`}
                className="px-3.5 py-1.5 border border-orva-caramel/30 hover:border-orva-caramel bg-orva-espresso/60 hover:bg-orva-espresso text-[11px] font-mono uppercase tracking-[0.2em] text-orva-cream hover:text-orva-caramel transition-all"
              >
                {div.index} / {div.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* =====================================================================
          01 / ORVA MEDIA — Cinema & Broadcast Sanctuary (Dark Chocolate / Espresso)
      ===================================================================== */}
      <section
        id="division-media"
        className="relative bg-orva-espresso text-orva-cream py-24 md:py-32 border-b border-orva-caramel/20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-editorial-grid-dark opacity-50 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-orva-caramel/20 items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 px-3.5 py-1.5 mb-5 bg-orva-chocolate border border-orva-caramel/35">
                <span className="w-2 h-2 rounded-full bg-orva-caramel animate-ping" />
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-orva-caramel">
                  {mediaDiv.code} • ON AIR & IN PRODUCTION
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-orva-cream">
                {mediaDiv.name}
              </h2>
              <p className="mt-3 font-serif italic text-2xl sm:text-3xl text-orva-caramel">
                {mediaDiv.tagline}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-base text-orva-cream/80 leading-relaxed">
                {mediaDiv.description}
              </p>
              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-orva-caramel/20">
                {mediaDiv.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-serif text-2xl sm:text-3xl text-orva-caramel font-semibold">
                      {m.value}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-orva-cream/65 mt-1">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Media Visual Showcase + Interactive Acoustic Studio Selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 my-14 items-stretch">
            {/* Left Visual Frame */}
            <div className="lg:col-span-7 relative group overflow-hidden border border-orva-caramel/30 bg-orva-chocolate min-h-[380px]">
              <img
                src={mediaDiv.heroImage}
                alt="ORVA MEDIA Broadcast & Production Studio"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orva-espresso via-orva-espresso/30 to-transparent" />

              {/* Acoustic Waveform HUD Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-orva-espresso/90 backdrop-blur-md border border-orva-caramel/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-orva-caramel block">
                    STUDIO SIGNAL MONITOR — 48kHz / 24-BIT
                  </span>
                  <p className="font-serif text-xl text-orva-cream mt-0.5">
                    {mediaDiv.studioSpecs[selectedSuiteIdx].zone}
                  </p>
                </div>
                {/* Animated Acoustic Bars */}
                <div className="flex items-end gap-1 h-8" aria-hidden="true">
                  {[45, 80, 60, 95, 70, 88, 50, 92, 65, 78, 55, 84].map((h, i) => (
                    <span
                      key={i}
                      className="w-1.5 bg-orva-caramel transition-all duration-300"
                      style={{
                        height: `${((h + selectedSuiteIdx * 13) % 75) + 25}%`,
                        opacity: 0.55 + (i % 3) * 0.15,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Studio Architecture Interactive Panel */}
            <div className="lg:col-span-5 bg-orva-chocolate/70 border border-orva-caramel/25 p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-orva-caramel/20">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-orva-caramel flex items-center gap-2">
                    <Sliders className="w-4 h-4" />
                    Studio Production Suites
                  </span>
                  <span className="font-mono text-[10px] text-orva-cream/60">SELECT ZONE</span>
                </div>

                <div className="space-y-3">
                  {mediaDiv.studioSpecs.map((spec, idx) => {
                    const active = selectedSuiteIdx === idx;
                    return (
                      <button
                        key={spec.zone}
                        type="button"
                        onClick={() => setSelectedSuiteIdx(idx)}
                        className={`w-full text-left p-4 border transition-all ${
                          active
                            ? 'bg-orva-espresso border-orva-caramel'
                            : 'bg-orva-espresso/45 border-orva-caramel/15 hover:border-orva-caramel/45'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-serif text-lg text-orva-cream font-medium">
                            {spec.zone}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 bg-orva-chocolate text-orva-caramel border border-orva-caramel/30">
                            {spec.status}
                          </span>
                        </div>
                        <p className="text-xs text-orva-cream/75 leading-relaxed">{spec.specs}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-orva-caramel/20 flex items-center justify-between">
                <Link
                  to="/contact?division=media"
                  className="inline-flex items-center gap-2.5 bg-orva-caramel text-orva-espresso hover:bg-orva-cream px-5 py-3 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all"
                >
                  <span>{mediaDiv.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/portfolio?category=media"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-orva-caramel hover:text-orva-cream underline underline-offset-4"
                >
                  View Media Reel
                </Link>
              </div>
            </div>
          </div>

          {/* 4 Specialized Services of ORVA MEDIA */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mediaDiv.services.map((service, idx) => {
              const Icon = mediaIcons[idx] || Mic;
              return (
                <motion.div
                  key={service.code}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-orva-chocolate/55 hover:bg-orva-chocolate border border-orva-caramel/20 hover:border-orva-caramel/55 p-6 flex flex-col justify-between transition-all duration-300 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-xs text-orva-caramel tracking-[0.2em]">
                        {service.code}
                      </span>
                      <div className="w-10 h-10 flex items-center justify-center bg-orva-espresso border border-orva-caramel/30 text-orva-caramel group-hover:bg-orva-caramel group-hover:text-orva-espresso transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-serif text-2xl text-orva-cream font-medium mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-orva-cream/75 leading-relaxed mb-5">
                      {service.description}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-orva-caramel/15 space-y-1.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 font-mono text-[11px] text-orva-caramel"
                      >
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          02 / ORVA DEV — Digital Architecture & Software Lab (Dark Chocolate / Mocha)
      ===================================================================== */}
      <section
        id="division-dev"
        className="relative bg-orva-chocolate text-orva-cream py-24 md:py-32 border-b border-orva-caramel/25 overflow-hidden"
      >
        <div className="absolute inset-0 bg-editorial-grid-dark opacity-60 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-orva-caramel/25 items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 px-3.5 py-1.5 mb-5 bg-orva-espresso border border-orva-caramel/35">
                <Terminal className="w-3.5 h-3.5 text-orva-caramel" />
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-orva-caramel">
                  {devDiv.code} • FULL-STACK ENGINEERING ATELIER
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-orva-cream">
                {devDiv.name}
              </h2>
              <p className="mt-3 font-serif italic text-2xl sm:text-3xl text-orva-caramel">
                {devDiv.tagline}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-base text-orva-cream/85 leading-relaxed">{devDiv.description}</p>
              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-orva-caramel/25">
                {devDiv.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-mono text-2xl sm:text-3xl text-orva-caramel font-semibold">
                      {m.value}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-orva-cream/70 mt-1">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Specialized Services of ORVA DEV */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 my-14">
            {devDiv.services.map((service, idx) => {
              const Icon = devIcons[idx] || Code2;
              return (
                <motion.div
                  key={service.code}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-orva-espresso/85 hover:bg-orva-espresso border border-orva-caramel/25 hover:border-orva-caramel p-6 flex flex-col justify-between transition-all duration-300 group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-xs text-orva-caramel tracking-[0.2em]">
                        {service.code}
                      </span>
                      <div className="w-10 h-10 flex items-center justify-center bg-orva-chocolate border border-orva-caramel/30 text-orva-caramel group-hover:bg-orva-caramel group-hover:text-orva-espresso transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-serif text-2xl text-orva-cream font-medium mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-orva-cream/75 leading-relaxed mb-5">
                      {service.description}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-orva-caramel/15 space-y-1.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 font-mono text-[11px] text-orva-caramel"
                      >
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Architecture Blueprint & Live Code/System Console */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-orva-espresso border border-orva-caramel/30 p-6 sm:p-10">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-orva-caramel">
                  SYSTEM ARCHITECTURE & STACK
                </span>
                <h3 className="font-serif text-3xl text-orva-cream mt-2">
                  Engineered for Speed, Scale & Editorial Polish
                </h3>
                <p className="text-sm text-orva-cream/75 mt-2 leading-relaxed">
                  Every ORVA DEV platform is architected with clean modular codebases, zero-bloat
                  performance budgets, and rock-solid security.
                </p>

                <div className="mt-6 space-y-3">
                  {devDiv.techBlueprint.map((layer, idx) => {
                    const active = selectedLayerIdx === idx;
                    return (
                      <button
                        key={layer.layer}
                        type="button"
                        onClick={() => setSelectedLayerIdx(idx)}
                        className={`w-full text-left p-4 border transition-all ${
                          active
                            ? 'bg-orva-chocolate border-orva-caramel'
                            : 'bg-orva-chocolate/35 border-orva-caramel/15 hover:border-orva-caramel/45'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs uppercase tracking-[0.2em] text-orva-caramel">
                            0{idx + 1} // {layer.layer}
                          </span>
                          <span className="font-mono text-[11px] text-orva-cream/80">
                            {layer.benchmark}
                          </span>
                        </div>
                        <p className="font-mono text-xs text-orva-cream mt-2">{layer.stack}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-orva-caramel/20">
                <Link
                  to="/contact?division=dev"
                  className="inline-flex items-center gap-2.5 bg-orva-caramel text-orva-espresso hover:bg-orva-cream px-5 py-3 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all"
                >
                  <span>{devDiv.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/portfolio?category=dev"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-orva-caramel hover:text-orva-cream underline underline-offset-4"
                >
                  Inspect Dev Case Studies
                </Link>
              </div>
            </div>

            {/* Right Visual & Telemetry Blueprint Card */}
            <div className="lg:col-span-6 relative overflow-hidden border border-orva-caramel/25 bg-orva-chocolate/50 min-h-[340px] flex flex-col justify-between p-6">
              <div className="flex items-center justify-between border-b border-orva-caramel/20 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-orva-cinnamon" />
                  <span className="w-2.5 h-2.5 rounded-full bg-orva-caramel" />
                  <span className="w-2.5 h-2.5 rounded-full bg-orva-cream/60" />
                </div>
                <span className="font-mono text-[11px] text-orva-caramel">
                  orva-core://deployment-telemetry.ts
                </span>
              </div>

              <div className="my-6 font-mono text-xs space-y-2.5 text-orva-cream/90">
                <p className="text-orva-caramel">
                  // Active Blueprint: {devDiv.techBlueprint[selectedLayerIdx].layer}
                </p>
                <p>
                  <span className="text-orva-cinnamon">const</span> orvaPlatform ={' '}
                  <span className="text-orva-caramel">createArchitecture</span>(&#123;
                </p>
                <p className="pl-4">
                  division: <span className="text-orva-caramel">'ORVA_DEV'</span>,
                </p>
                <p className="pl-4">
                  capabilities: [
                  <span className="text-orva-caramel">
                    'Web', 'Mobile_iOS_Android', 'Custom_Software', 'AI_Solutions'
                  </span>
                  ],
                </p>
                <p className="pl-4">
                  stack:{' '}
                  <span className="text-orva-caramel">
                    '{devDiv.techBlueprint[selectedLayerIdx].stack}'
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  targetSLA:{' '}
                  <span className="text-orva-caramel">
                    '{devDiv.techBlueprint[selectedLayerIdx].benchmark}'
                  </span>
                </p>
                <p>&#125;);</p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-orva-caramel/20 bg-orva-espresso/75 p-4">
                <div>
                  <span className="font-mono text-[10px] uppercase text-orva-cream/60 block">
                    LIGHTHOUSE
                  </span>
                  <span className="font-mono text-lg text-orva-caramel font-semibold">
                    100 / 100
                  </span>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-orva-cream/60 block">
                    SECURITY
                  </span>
                  <span className="font-mono text-lg text-orva-caramel font-semibold">
                    SOC2 / TLS1.3
                  </span>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase text-orva-cream/60 block">
                    EDGE LATENCY
                  </span>
                  <span className="font-mono text-lg text-orva-caramel font-semibold">~24ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03 / ORVA BABY — Poetic Newborn & Family Sanctuary (Warm Cream / Caramel)
      ===================================================================== */}
      <section
        id="division-baby"
        className="relative bg-orva-cream text-orva-espresso py-24 md:py-32 border-b border-orva-chocolate/15 overflow-hidden"
      >
        <div className="absolute inset-0 bg-editorial-grid-light opacity-70 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-orva-chocolate/15 items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 px-3.5 py-1.5 mb-5 bg-orva-sand border border-orva-mocha/30">
                <Sparkles className="w-3.5 h-3.5 text-orva-mocha" />
                <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-orva-mocha">
                  {babyDiv.code} • FINE ART NEWBORN & FAMILY ATELIER
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-orva-espresso">
                {babyDiv.name}
              </h2>
              <p className="mt-3 font-serif italic text-2xl sm:text-3xl text-orva-mocha">
                {babyDiv.tagline}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-base text-orva-espresso/80 leading-relaxed">
                {babyDiv.description}
              </p>
              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-orva-chocolate/15">
                {babyDiv.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-serif text-2xl sm:text-3xl text-orva-chocolate font-semibold">
                      {m.value}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-orva-espresso/65 mt-1">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Editorial Lookbook Split for ORVA BABY */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 my-14 items-stretch">
            {/* Warm Gallery Portrait Frame */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5">
              <div className="sm:col-span-7 relative overflow-hidden border border-orva-chocolate/20 bg-orva-sand min-h-[360px] group">
                <img
                  src={babyDiv.heroImage}
                  alt="ORVA BABY Newborn Fine Art Photography"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-orva-linen/95 backdrop-blur-sm p-4 border border-orva-chocolate/15">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orva-mocha">
                    DAYS 5 TO 18 • ORGANIC LINEN & CASHMERE
                  </span>
                  <p className="font-serif text-lg text-orva-espresso mt-0.5">
                    Pure, unhurried newborn sessions guided by your baby’s natural rhythm.
                  </p>
                </div>
              </div>

              <div className="sm:col-span-5 flex flex-col justify-between gap-5">
                <div className="relative overflow-hidden border border-orva-chocolate/20 bg-orva-sand flex-1 min-h-[210px] group">
                  <img
                    src={babyDiv.secondaryImage}
                    alt="ORVA BABY Family & Milestone Memories"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 bg-orva-chocolate text-orva-cream border border-orva-chocolate">
                  <div className="flex items-center gap-2 text-orva-caramel font-mono text-[10px] uppercase tracking-[0.22em]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Certified Newborn Sanctuary</span>
                  </div>
                  <p className="font-serif italic text-xl mt-2 text-orva-cream">
                    “Every tiny eyelash, curled finger, and peaceful breath—preserved as a family
                    heirloom.”
                  </p>
                </div>
              </div>
            </div>

            {/* Right Sanctuary Care & Experience Selector */}
            <div className="lg:col-span-5 bg-orva-linen border border-orva-chocolate/20 p-7 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-orva-mocha block mb-2">
                  THE ORVA BABY SANCTUARY PROMISE
                </span>
                <h3 className="font-serif text-3xl text-orva-espresso mb-5">
                  Designed for Calm, Warmth & Timeless Tenderness
                </h3>

                <div className="space-y-3">
                  {babyDiv.sanctuaryFeatures.map((feat, idx) => {
                    const active = selectedSanctuaryIdx === idx;
                    return (
                      <button
                        key={feat.title}
                        type="button"
                        onClick={() => setSelectedSanctuaryIdx(idx)}
                        className={`w-full text-left p-4 border transition-all ${
                          active
                            ? 'bg-orva-cream border-orva-chocolate shadow-sm'
                            : 'bg-orva-sand/45 border-orva-chocolate/15 hover:border-orva-chocolate/40'
                        }`}
                      >
                        <p className="font-serif text-xl text-orva-espresso font-semibold">
                          0{idx + 1}. {feat.title}
                        </p>
                        <p className="text-xs text-orva-espresso/75 mt-1.5 leading-relaxed">
                          {feat.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-orva-chocolate/15 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/contact?division=baby"
                  className="inline-flex items-center gap-2.5 bg-orva-chocolate text-orva-cream hover:bg-orva-espresso px-5 py-3 text-xs font-mono uppercase tracking-[0.2em] font-medium transition-all"
                >
                  <span>{babyDiv.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 text-orva-caramel" />
                </Link>
                <Link
                  to="/portfolio?category=baby"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-orva-mocha hover:text-orva-espresso underline underline-offset-4"
                >
                  View Baby Gallery
                </Link>
              </div>
            </div>
          </div>

          {/* 4 Specialized Services of ORVA BABY */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {babyDiv.services.map((service, idx) => {
              const Icon = babyIcons[idx] || Heart;
              return (
                <motion.div
                  key={service.code}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-orva-linen hover:bg-white border border-orva-chocolate/15 hover:border-orva-mocha p-6 flex flex-col justify-between transition-all duration-300 group shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-xs text-orva-mocha tracking-[0.2em]">
                        {service.code}
                      </span>
                      <div className="w-10 h-10 flex items-center justify-center bg-orva-cream border border-orva-chocolate/20 text-orva-chocolate group-hover:bg-orva-chocolate group-hover:text-orva-caramel transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-serif text-2xl text-orva-espresso font-semibold mb-2.5">
                      {service.title}
                    </h3>
                    <p className="text-sm text-orva-espresso/75 leading-relaxed mb-5">
                      {service.description}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-orva-chocolate/10 space-y-1.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 font-mono text-[11px] text-orva-mocha"
                      >
                        <Check className="w-3.5 h-3.5 shrink-0 text-orva-cinnamon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
