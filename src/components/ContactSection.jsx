import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  CheckCircle2,
  Send,
  Mic,
  Code2,
  Sparkles,
  Clock,
} from 'lucide-react';
import { BRAND_INFO, INQUIRY_CONFIG } from '../data/orvaData';

const divisionTabIcons = {
  media: Mic,
  dev: Code2,
  baby: Sparkles,
};

export default function ContactSection({ initialDivision = 'media' }) {
  const [selectedDivision, setSelectedDivision] = useState(
    INQUIRY_CONFIG[initialDivision] ? initialDivision : 'media'
  );

  const currentConfig = INQUIRY_CONFIG[selectedDivision] || INQUIRY_CONFIG.media;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    service: currentConfig.services[0],
    timeline: currentConfig.timelines[0],
    message: '',
  });

  const [submittedRef, setSubmittedRef] = useState(null);

  useEffect(() => {
    if (INQUIRY_CONFIG[initialDivision]) {
      setSelectedDivision(initialDivision);
    }
  }, [initialDivision]);

  useEffect(() => {
    const cfg = INQUIRY_CONFIG[selectedDivision] || INQUIRY_CONFIG.media;
    setFormData((prev) => ({
      ...prev,
      service: cfg.services[0],
      timeline: cfg.timelines[0],
    }));
  }, [selectedDivision]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomCode = `ORV-${selectedDivision.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef({
      code: randomCode,
      divisionLabel: currentConfig.label,
      ...formData,
    });
  };

  const buildWhatsAppUrl = () => {
    const customText = formData.fullName
      ? `Hello ORVA Concierge, my name is ${formData.fullName}. I am inquiring about ${currentConfig.label} — Service: ${formData.service} (${formData.timeline}). ${formData.message}`
      : currentConfig.whatsappPreFill;
    return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(customText)}`;
  };

  return (
    <section
      id="contact"
      className="relative bg-orva-cream text-orva-espresso py-24 md:py-32 border-b border-orva-chocolate/20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-editorial-grid-light opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-orva-chocolate/20">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-orva-mocha block mb-3">
              Private Concierge & Studio Booking
            </span>
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-orva-espresso">
              Initiate a Conversation.
            </h2>
            <p className="mt-3 text-base text-orva-espresso/80 max-w-xl">
              Select your inquiry division below to connect directly with our senior producers,
              software architects, or newborn studio coordinators.
            </p>
          </div>

          {/* Direct WhatsApp Contact Button */}
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-orva-chocolate text-orva-cream hover:bg-orva-espresso px-6 py-4 text-xs font-mono uppercase tracking-[0.22em] font-semibold border border-orva-chocolate transition-all shadow-md self-start lg:self-end"
          >
            <MessageCircle className="w-4 h-4 text-orva-caramel" />
            <span>WhatsApp Concierge ({currentConfig.label})</span>
            <ArrowUpRight className="w-4 h-4 text-orva-caramel" />
          </a>
        </div>

        {/* Main Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-14 items-start">
          {/* Left Column: Separate Inquiry Categories + Form */}
          <div className="lg:col-span-8 bg-orva-linen border border-orva-chocolate/20 p-6 sm:p-10 shadow-sm">
            {/* 1. Separate Inquiry Category Tabs for MEDIA, DEV and BABY */}
            <div className="mb-8">
              <label className="block font-mono text-[11px] uppercase tracking-[0.24em] text-orva-mocha mb-3">
                Step 01 — Choose Inquiry Division
              </label>
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                role="tablist"
                aria-label="Inquiry Division Categories"
              >
                {Object.values(INQUIRY_CONFIG).map((cfg) => {
                  const Icon = divisionTabIcons[cfg.id] || Sparkles;
                  const active = selectedDivision === cfg.id;
                  return (
                    <button
                      key={cfg.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedDivision(cfg.id);
                        setSubmittedRef(null);
                      }}
                      className={`text-left p-4 border transition-all duration-300 ${
                        active
                          ? 'bg-orva-chocolate text-orva-cream border-orva-chocolate shadow-md'
                          : 'bg-orva-cream text-orva-espresso border-orva-chocolate/20 hover:border-orva-mocha'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
                            active ? 'text-orva-caramel' : 'text-orva-mocha'
                          }`}
                        >
                          {cfg.id.toUpperCase()} INQUIRY
                        </span>
                        <Icon
                          className={`w-4 h-4 ${
                            active ? 'text-orva-caramel' : 'text-orva-mocha'
                          }`}
                        />
                      </div>
                      <p className="font-serif text-xl font-semibold">{cfg.label}</p>
                      <p
                        className={`text-[11px] mt-1 line-clamp-2 ${
                          active ? 'text-orva-cream/80' : 'text-orva-espresso/70'
                        }`}
                      >
                        {cfg.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Form or Confirmation View */}
            <AnimatePresence mode="wait">
              {submittedRef ? (
                <motion.div
                  key="submitted-state"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-orva-espresso text-orva-cream p-8 border border-orva-caramel/40 space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-orva-caramel/20 pb-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-orva-caramel" />
                      <span className="font-mono text-xs uppercase tracking-[0.24em] text-orva-caramel">
                        Inquiry Registered • {submittedRef.code}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-orva-cream/70">
                      {submittedRef.divisionLabel}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-3xl text-orva-cream">
                      Thank you, {submittedRef.fullName}.
                    </h3>
                    <p className="text-sm text-orva-cream/80 mt-2 leading-relaxed">
                      Your inquiry for <strong>{submittedRef.service}</strong> under{' '}
                      <strong>{submittedRef.divisionLabel}</strong> has been routed to our dedicated
                      division director. We respond within 4 business hours.
                    </p>
                  </div>

                  <div className="p-4 bg-orva-chocolate/65 border border-orva-caramel/25 text-xs font-mono space-y-1.5 text-orva-cream/90">
                    <p>DIVISION: {submittedRef.divisionLabel}</p>
                    <p>SERVICE: {submittedRef.service}</p>
                    <p>TIMELINE: {submittedRef.timeline}</p>
                    <p>CONTACT: {submittedRef.email}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-orva-caramel text-orva-espresso hover:bg-orva-cream px-5 py-3 text-xs font-mono uppercase tracking-[0.2em] font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continue Immediately on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="font-mono text-xs uppercase tracking-[0.2em] text-orva-caramel hover:text-orva-cream underline underline-offset-4"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key={selectedDivision}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block font-mono text-[11px] uppercase tracking-[0.2em] text-orva-espresso mb-2"
                      >
                        Full Name / Brand *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Julian Vance"
                        className="w-full bg-orva-cream border border-orva-chocolate/25 focus:border-orva-chocolate px-4 py-3.5 text-sm text-orva-espresso placeholder:text-orva-espresso/40 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block font-mono text-[11px] uppercase tracking-[0.2em] text-orva-espresso mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className="w-full bg-orva-cream border border-orva-chocolate/25 focus:border-orva-chocolate px-4 py-3.5 text-sm text-orva-espresso placeholder:text-orva-espresso/40 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block font-mono text-[11px] uppercase tracking-[0.2em] text-orva-espresso mb-2"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className="w-full bg-orva-cream border border-orva-chocolate/25 focus:border-orva-chocolate px-4 py-3.5 text-sm text-orva-espresso placeholder:text-orva-espresso/40 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="timeline"
                        className="block font-mono text-[11px] uppercase tracking-[0.2em] text-orva-espresso mb-2"
                      >
                        {currentConfig.timelineLabel}
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="w-full bg-orva-cream border border-orva-chocolate/25 focus:border-orva-chocolate px-4 py-3.5 text-sm text-orva-espresso focus:outline-none"
                      >
                        {currentConfig.timelines.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Specialized Service Selector for current division */}
                  <div>
                    <label
                      htmlFor="service"
                      className="block font-mono text-[11px] uppercase tracking-[0.2em] text-orva-espresso mb-2"
                    >
                      Specialized {currentConfig.label} Service *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {currentConfig.services.map((srv) => {
                        const isPicked = formData.service === srv;
                        return (
                          <button
                            key={srv}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, service: srv }))}
                            className={`text-left px-3.5 py-2.5 text-xs font-mono border transition-all ${
                              isPicked
                                ? 'bg-orva-chocolate text-orva-cream border-orva-chocolate'
                                : 'bg-orva-cream text-orva-espresso/85 border-orva-chocolate/20 hover:border-orva-mocha'
                            }`}
                          >
                            {srv}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-mono text-[11px] uppercase tracking-[0.2em] text-orva-espresso mb-2"
                    >
                      Project or Session Details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={currentConfig.placeholder}
                      className="w-full bg-orva-cream border border-orva-chocolate/25 focus:border-orva-chocolate p-4 text-sm text-orva-espresso placeholder:text-orva-espresso/40 focus:outline-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-3 bg-orva-chocolate text-orva-cream hover:bg-orva-espresso px-8 py-4 text-xs font-mono uppercase tracking-[0.22em] font-semibold transition-all"
                    >
                      <Send className="w-4 h-4 text-orva-caramel" />
                      <span>Send {currentConfig.label} Inquiry</span>
                    </button>

                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-orva-chocolate/35 hover:border-orva-chocolate bg-orva-cream px-5 py-4 text-xs font-mono uppercase tracking-[0.18em] text-orva-espresso transition-all"
                    >
                      <MessageCircle className="w-4 h-4 text-orva-mocha" />
                      <span>Chat via WhatsApp Instead</span>
                    </a>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Studio Coordinates, Direct Email, WhatsApp & Social Links */}
          <div className="lg:col-span-4 space-y-6">
            {/* Dark Chocolate Direct Contact Card */}
            <div className="bg-orva-chocolate text-orva-cream p-8 border border-orva-caramel/30 space-y-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-orva-caramel block mb-1">
                  DIRECT STUDIO CHANNELS
                </span>
                <h3 className="font-serif text-3xl text-orva-cream">ORVA Concierge Desk</h3>
              </div>

              <div className="space-y-4 pt-2 border-t border-orva-caramel/20">
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-9 h-9 bg-orva-espresso border border-orva-caramel/30 flex items-center justify-center text-orva-caramel shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orva-caramel/80 block">
                      Electronic Mail
                    </span>
                    <span className="font-serif text-xl text-orva-cream group-hover:text-orva-caramel transition-colors">
                      {BRAND_INFO.email}
                    </span>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3.5 group"
                >
                  <div className="w-9 h-9 bg-orva-espresso border border-orva-caramel/30 flex items-center justify-center text-orva-caramel shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orva-caramel/80 block">
                      Direct Line & WhatsApp
                    </span>
                    <span className="font-serif text-xl text-orva-cream group-hover:text-orva-caramel transition-colors">
                      {BRAND_INFO.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 bg-orva-espresso border border-orva-caramel/30 flex items-center justify-center text-orva-caramel shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orva-caramel/80 block">
                      Flagship Studio & Sanctuary
                    </span>
                    <span className="font-serif text-lg text-orva-cream">
                      {BRAND_INFO.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 bg-orva-espresso border border-orva-caramel/30 flex items-center justify-center text-orva-caramel shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orva-caramel/80 block">
                      Atelier Hours
                    </span>
                    <span className="text-xs text-orva-cream/85 block mt-0.5">
                      Mon – Sat: 09:00 – 20:00 (By Appointment)
                    </span>
                  </div>
                </div>
              </div>

              {/* Dedicated WhatsApp CTA Inside Sidebar */}
              <div className="pt-4 border-t border-orva-caramel/20">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-orva-caramel text-orva-espresso hover:bg-orva-cream py-3.5 px-5 font-mono text-xs uppercase tracking-[0.2em] font-semibold transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Social Media Channels Card */}
            <div className="bg-orva-espresso text-orva-cream p-7 border border-orva-caramel/25">
              <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-orva-caramel block mb-4">
                SOCIAL CHANNELS & DISPATCHES
              </span>
              <div className="divide-y divide-orva-caramel/15">
                {BRAND_INFO.socials.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 flex items-center justify-between group"
                  >
                    <div>
                      <span className="font-serif text-lg text-orva-cream group-hover:text-orva-caramel transition-colors block">
                        {soc.name}
                      </span>
                      <span className="font-mono text-[11px] text-orva-cream/60">{soc.handle}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-orva-caramel group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
