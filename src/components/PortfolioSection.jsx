import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  X,
  CheckCircle2,
  Layers,
  Calendar,
  Award,
  Eye,
} from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/orvaData';

const CATEGORIES = [
  { id: 'all', label: 'All Works' },
  { id: 'media', label: 'ORVA MEDIA' },
  { id: 'dev', label: 'ORVA DEV' },
  { id: 'baby', label: 'ORVA BABY' },
];

export default function PortfolioSection({ initialCategory = 'all', limit = null }) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const filtered =
    activeCategory === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.division === activeCategory);

  const displayedProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section
      id="portfolio"
      className="relative bg-orva-espresso text-orva-cream py-24 md:py-32 border-b border-orva-caramel/20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-editorial-grid-dark opacity-45 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Category Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-orva-caramel/20">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-orva-caramel block mb-3">
              Curated Archive • Selected Works
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-orva-cream">
              The ORVA Portfolio
            </h2>
            <p className="mt-3 text-base text-orva-cream/75 max-w-xl">
              Explore flagship productions, engineered digital platforms, and fine-art newborn
              collections across our three divisions.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter portfolio by ORVA division"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2.5 text-xs font-mono uppercase tracking-[0.2em] border transition-all duration-300 ${
                    isActive
                      ? 'bg-orva-caramel text-orva-espresso border-orva-caramel font-semibold'
                      : 'bg-orva-chocolate/55 text-orva-cream/85 border-orva-caramel/25 hover:border-orva-caramel/65 hover:text-orva-caramel'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Editorial Image Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 my-14"
        >
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, idx) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer bg-orva-chocolate/65 border border-orva-caramel/20 hover:border-orva-caramel flex flex-col justify-between overflow-hidden transition-all duration-500"
              >
                {/* Image Container with Hover Reveal */}
                <div className="relative h-72 overflow-hidden bg-orva-espresso border-b border-orva-caramel/20">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-orva-espresso via-orva-espresso/25 to-transparent opacity-80 group-hover:opacity-65 transition-opacity" />

                  {/* Division Badge & Year */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 bg-orva-espresso/90 border border-orva-caramel/40 font-mono text-[10px] uppercase tracking-[0.22em] text-orva-caramel">
                      {project.divisionLabel}
                    </span>
                    <span className="px-2.5 py-1 bg-orva-chocolate/90 font-mono text-[10px] text-orva-cream/85">
                      {project.year}
                    </span>
                  </div>

                  {/* Hover Action Pill */}
                  <div className="absolute bottom-4 right-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-orva-caramel text-orva-espresso font-mono text-[10px] uppercase tracking-[0.2em] font-semibold">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect Case</span>
                    </span>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-orva-caramel mb-1.5">
                      {project.category}
                    </p>
                    <h3 className="font-serif text-2xl text-orva-cream font-medium group-hover:text-orva-caramel transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-orva-cream/75 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  {/* Deliverables Tags */}
                  <div className="pt-4 border-t border-orva-caramel/15 flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.deliverables.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 bg-orva-espresso/75 text-orva-cream/80 border border-orva-caramel/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-orva-caramel shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Archive Footer */}
        <div className="pt-8 border-t border-orva-caramel/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-orva-cream/70">
            Showing {displayedProjects.length} of {PORTFOLIO_PROJECTS.length} curated flagship works
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-orva-caramel text-orva-espresso hover:bg-orva-cream px-5 py-3 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all"
            >
              <span>Commission a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Case Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-orva-espresso border border-orva-caramel/40 text-orva-cream overflow-hidden shadow-2xl my-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-orva-espresso/90 border border-orva-caramel/40 text-orva-cream hover:text-orva-caramel flex items-center justify-center"
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 relative min-h-[280px] md:min-h-[420px] bg-orva-chocolate">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-orva-espresso/90 border border-orva-caramel/30 p-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-orva-caramel block">
                      {selectedProject.divisionLabel} • {selectedProject.year}
                    </span>
                    <span className="font-serif text-lg text-orva-cream">
                      Client: {selectedProject.client}
                    </span>
                  </div>
                </div>

                <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between space-y-6">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-orva-caramel">
                      {selectedProject.category}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-orva-cream mt-2">
                      {selectedProject.title}
                    </h3>
                    <p className="mt-4 text-sm text-orva-cream/80 leading-relaxed">
                      {selectedProject.summary}
                    </p>

                    <div className="mt-6 pt-5 border-t border-orva-caramel/20">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-orva-caramel mb-3 flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5" />
                        <span>Key Deliverables</span>
                      </p>
                      <ul className="space-y-2">
                        {selectedProject.deliverables.map((d) => (
                          <li key={d} className="flex items-center gap-2 text-xs text-orva-cream">
                            <CheckCircle2 className="w-3.5 h-3.5 text-orva-caramel shrink-0" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 p-4 bg-orva-chocolate/65 border border-orva-caramel/25">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-orva-caramel flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5" />
                        <span>Impact & Outcome</span>
                      </p>
                      <p className="font-serif italic text-lg text-orva-cream mt-1">
                        “{selectedProject.outcome}”
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-orva-caramel/20 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={`/contact?division=${selectedProject.division}`}
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex items-center gap-2 bg-orva-caramel text-orva-espresso hover:bg-orva-cream px-5 py-3 text-xs font-mono uppercase tracking-[0.2em] font-semibold"
                    >
                      <span>Inquire With {selectedProject.divisionLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="font-mono text-xs uppercase tracking-[0.18em] text-orva-cream/65 hover:text-orva-caramel"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
