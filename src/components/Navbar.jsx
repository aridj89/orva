import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Mic,
  Code2,
  Sparkles,
  MessageCircle,
} from 'lucide-react';
import OrvaLogo from './OrvaLogo';
import { DIVISIONS, BRAND_INFO } from '../data/orvaData';

const divisionIcons = {
  media: Mic,
  dev: Code2,
  baby: Sparkles,
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDivisionsOpen(false);
  }, [location.pathname, location.search]);

  const handleSectionOrPageNav = (path, hashId) => {
    setMobileMenuOpen(false);
    setDivisionsOpen(false);
    if (location.pathname === '/' && hashId) {
      const el = document.getElementById(hashId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate(path);
  };

  const navItems = [
    { label: 'Home', to: '/', hash: 'hero' },
    { label: 'Our Divisions', to: '/divisions', hash: 'divisions', hasDropdown: true },
    { label: 'About ORVA', to: '/about', hash: 'about' },
    { label: 'Portfolio', to: '/portfolio', hash: 'portfolio' },
    { label: 'Contact', to: '/contact', hash: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileMenuOpen
          ? 'bg-orva-espresso/95 backdrop-blur-md border-b border-orva-caramel/20 py-3.5 shadow-2xl shadow-black/30'
          : 'bg-gradient-to-b from-orva-espresso/90 via-orva-espresso/55 to-transparent border-b border-orva-caramel/10 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="ORVA Home"
          className="focus:outline-none"
        >
          <OrvaLogo variant="light" size="sm" showSlogan={!scrolled} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          {navItems.map((item) => {
            if (item.hasDropdown) {
              const isDivActive = location.pathname.startsWith('/divisions');
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDivisionsOpen(true)}
                  onMouseLeave={() => setDivisionsOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => navigate('/divisions')}
                    className={`inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] py-2 transition-colors ${
                      isDivActive
                        ? 'text-orva-caramel'
                        : 'text-orva-cream/85 hover:text-orva-caramel'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        divisionsOpen ? 'rotate-180 text-orva-caramel' : ''
                      }`}
                    />
                  </button>

                  {/* Mega Dropdown for MEDIA / DEV / BABY */}
                  <AnimatePresence>
                    {divisionsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.22 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[680px]"
                      >
                        <div className="bg-orva-espresso border border-orva-caramel/30 shadow-2xl p-5 grid grid-cols-3 gap-4">
                          {DIVISIONS.map((div) => {
                            const Icon = divisionIcons[div.id] || Sparkles;
                            return (
                              <Link
                                key={div.id}
                                to={`/divisions?tab=${div.id}`}
                                className="group block p-4 bg-orva-chocolate/55 hover:bg-orva-chocolate border border-orva-caramel/15 hover:border-orva-caramel/50 transition-all duration-300"
                              >
                                <div className="flex items-center justify-between mb-3">
                                  <span className="font-mono text-[10px] tracking-[0.22em] text-orva-caramel">
                                    {div.index} / {div.shortName}
                                  </span>
                                  <Icon className="w-4 h-4 text-orva-caramel group-hover:scale-110 transition-transform" />
                                </div>
                                <p className="font-serif text-lg text-orva-cream font-semibold tracking-wide group-hover:text-orva-caramel transition-colors">
                                  {div.name}
                                </p>
                                <p className="mt-1.5 text-xs text-orva-cream/70 leading-relaxed line-clamp-3">
                                  {div.summary}
                                </p>
                                <div className="mt-3 pt-2.5 border-t border-orva-caramel/15 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-orva-caramel">
                                  <span>Explore Division</span>
                                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  `relative text-xs font-mono uppercase tracking-[0.2em] py-2 transition-colors ${
                    isActive
                      ? 'text-orva-caramel'
                      : 'text-orva-cream/85 hover:text-orva-caramel'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="orva-nav-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-orva-caramel"
                      />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right Actions: Division Pills + CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="hidden xl:flex items-center border border-orva-caramel/25 bg-orva-chocolate/50 px-2.5 py-1 gap-2 text-[10px] font-mono tracking-[0.18em] text-orva-caramel">
            <Link to="/divisions?tab=media" className="hover:text-orva-cream transition-colors">
              MEDIA
            </Link>
            <span className="text-orva-caramel/40">•</span>
            <Link to="/divisions?tab=dev" className="hover:text-orva-cream transition-colors">
              DEV
            </Link>
            <span className="text-orva-caramel/40">•</span>
            <Link to="/divisions?tab=baby" className="hover:text-orva-cream transition-colors">
              BABY
            </Link>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-orva-caramel text-orva-espresso hover:bg-orva-cream px-5 py-2.5 text-xs font-mono uppercase tracking-[0.2em] font-medium transition-all duration-300"
          >
            <span>Inquire</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center p-2.5 text-orva-cream hover:text-orva-caramel border border-orva-caramel/30 bg-orva-chocolate/60"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-orva-espresso border-b border-orva-caramel/30 overflow-hidden"
          >
            <div className="px-6 py-7 space-y-6">
              <div className="flex flex-col space-y-3">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSectionOrPageNav(item.to, item.hash)}
                    className="flex items-center justify-between py-2.5 border-b border-orva-caramel/15 text-left font-serif text-2xl text-orva-cream hover:text-orva-caramel transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-orva-caramel" />
                  </button>
                ))}
              </div>

              {/* Quick Division Cards in Mobile Drawer */}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-orva-caramel mb-3">
                  Select Division
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {DIVISIONS.map((div) => (
                    <Link
                      key={div.id}
                      to={`/divisions?tab=${div.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-3.5 bg-orva-chocolate/70 border border-orva-caramel/25 flex items-center justify-between"
                    >
                      <div>
                        <span className="block font-mono text-[10px] text-orva-caramel">
                          {div.index}
                        </span>
                        <span className="font-serif text-base text-orva-cream font-medium">
                          {div.name}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-orva-caramel" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-orva-caramel text-orva-espresso py-3.5 px-5 font-mono text-xs uppercase tracking-[0.2em] font-medium"
                >
                  <span>Start an Inquiry</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-orva-caramel/40 text-orva-cream py-3.5 px-5 font-mono text-xs uppercase tracking-[0.2em]"
                >
                  <MessageCircle className="w-4 h-4 text-orva-caramel" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
