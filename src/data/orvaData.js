export const BRAND_INFO = {
  name: 'ORVA',
  slogan: 'Creative • Digital • Visual Experiences',
  headline: 'Ideas Into Experiences.',
  subtitle:
    'An interdisciplinary creative house where cinema-grade production, bespoke software engineering, and timeless heirloom photography converge under one unmistakable aesthetic.',
  email: 'concierge@orva.studio',
  phone: '+1 (212) 849-0920',
  whatsappNumber: '12128490920',
  location: 'Atelier 04 — Design District & Private Studios',
  socials: [
    { name: 'Instagram', handle: '@orva.official', url: 'https://instagram.com' },
    { name: 'LinkedIn', handle: 'ORVA Creative House', url: 'https://linkedin.com' },
    { name: 'YouTube', handle: 'ORVA Media Network', url: 'https://youtube.com' },
    { name: 'Behance', handle: 'ORVA Visual Archive', url: 'https://behance.net' },
  ],
};

export const COLOR_PALETTE = [
  { name: 'Dark Espresso', hex: '#2B1712', role: 'Deep Architectural Anchor' },
  { name: 'Dark Chocolate', hex: '#4A261E', role: 'Signature Editorial Surface' },
  { name: 'Mocha Brown', hex: '#783F2B', role: 'Tactile Mid-Tone Depth' },
  { name: 'Cinnamon', hex: '#A66A4E', role: 'Warm Terracotta Accent' },
  { name: 'Caramel', hex: '#D6A98C', role: 'Luminous Highlight & Trim' },
  { name: 'Warm Cream', hex: '#F5E9DF', role: 'Gallery Canvas Background' },
];

export const DIVISIONS = [
  {
    id: 'media',
    index: '01',
    code: 'ORVA / MED—01',
    name: 'ORVA MEDIA',
    shortName: 'MEDIA',
    tagline: 'Sonic Precision & Cinema-Grade Visual Narratives',
    summary:
      'Podcast production, acoustically engineered studio environments, editorial photography, and high-impact commercial visual content.',
    description:
      'Designed for voices and brands that refuse to blend in. ORVA MEDIA combines a broadcast-calibrated multi-camera podcast studio, medium-format commercial photography, and narrative-driven video production under one roof.',
    theme: 'dark', // Dark Espresso & Dark Chocolate mood
    accentHex: '#D6A98C',
    bgHex: '#2B1712',
    cardBgHex: '#4A261E',
    heroImage:
      'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1400&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80',
    metrics: [
      { value: '4K / 6K', label: 'Multi-Cam Cinema Pipeline' },
      { value: '-68 dB', label: 'Acoustic Studio Noise Floor' },
      { value: '120+', label: 'Original Shows & Campaigns' },
    ],
    services: [
      {
        title: 'Podcast Production',
        code: 'M.01',
        description:
          'End-to-end show architecture: multi-camera 4K switching, Shure SM7dB & Neumann vocal chains, live sound mastering, and syndicated micro-content.',
        deliverables: ['Multi-Cam 4K Episode Cut', 'Dolby Atmos / Stereo Master', 'Vertical Social Reels Suite'],
      },
      {
        title: 'Professional Studio',
        code: 'M.02',
        description:
          'Acoustically isolated, warm-lit architectural sets customizable to your brand palette, complete with on-site technical director and hospitality lounge.',
        deliverables: ['Custom Set Styling', 'Live Switching Engineer', 'Teleprompter & Confidence Monitors'],
      },
      {
        title: 'Photography',
        code: 'M.03',
        description:
          'Executive portraiture, luxury product campaigns, architectural lookbooks, and editorial brand imagery shot with cinema lighting precision.',
        deliverables: ['Editorial Campaign Stills', 'High-End Color Grading', 'Print & Digital Licensing'],
      },
      {
        title: 'Video & Content Production',
        code: 'M.04',
        description:
          'Brand films, founder documentaries, commercial spots, and high-retention visual storytelling engineered for modern digital channels.',
        deliverables: ['Cinema Brand Anthem', 'Color-Graded Master', 'Multi-Ratio Campaign Delivery'],
      },
    ],
    studioSpecs: [
      {
        zone: 'Suite A — Flagship Podcast & Talk Set',
        specs: '4× Cinema Line Cameras • Warm Walnut & Espresso Acoustic Diffusers • 4-Host Custom Table',
        status: 'Broadcast Ready',
      },
      {
        zone: 'Suite B — Cyclorama & Editorial Stage',
        specs: 'Medium-Format Tethered Capture • Continuous Cinema Softboxes • Custom Textured Backdrops',
        status: 'Configurable Set',
      },
      {
        zone: 'Suite C — Mastering & Color Grading Bay',
        specs: 'DaVinci Resolve HDR Suite • Calibrated Reference Monitors • Spatial Audio Mixing',
        status: 'Post-Production',
      },
    ],
    ctaLabel: 'Book Studio or Media Production',
  },
  {
    id: 'dev',
    index: '02',
    code: 'ORVA / DEV—02',
    name: 'ORVA DEV',
    shortName: 'DEV',
    tagline: 'Bespoke Digital Architecture & High-Craft Software',
    summary:
      'Website development, native & cross-platform mobile applications, custom enterprise software, and scalable digital solutions.',
    description:
      'Where engineering rigor meets editorial taste. ORVA DEV builds ultra-fast web experiences, intuitive iOS and Android applications, and tailored software systems designed for longevity, security, and conversion.',
    theme: 'mocha', // Mocha & Dark Chocolate technical luxury mood
    accentHex: '#A66A4E',
    bgHex: '#4A261E',
    cardBgHex: '#2B1712',
    heroImage:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    metrics: [
      { value: '99.9%', label: 'Production Uptime SLA' },
      { value: '<0.8s', label: 'First Contentful Paint' },
      { value: '100', label: 'Core Web Vitals Target' },
    ],
    services: [
      {
        title: 'Website Development',
        code: 'D.01',
        description:
          'Flagship brand websites, interactive 3D/motion web experiences, and high-converting headless e-commerce platforms built with modern frameworks.',
        deliverables: ['Custom Design System', 'React / Next.js Architecture', 'Technical SEO & Edge CDN'],
      },
      {
        title: 'Mobile Applications',
        code: 'D.02',
        description:
          'Silky-smooth iOS and Android applications engineered with native performance, biometric security, offline resilience, and refined gesture UX.',
        deliverables: ['iOS & Android Builds', 'App Store Launch Management', 'Push & Real-Time Sync'],
      },
      {
        title: 'Custom Software',
        code: 'D.03',
        description:
          'Bespoke internal platforms, SaaS products, booking engines, client portals, and automated workflow systems tailored to your operational logic.',
        deliverables: ['Cloud API & Microservices', 'Role-Based Admin Portals', 'Automated CI/CD Pipeline'],
      },
      {
        title: 'Digital Solutions',
        code: 'D.04',
        description:
          'AI workflow integrations, CRM orchestration, payment infrastructure, analytics instrumentation, and technical consulting for scaling brands.',
        deliverables: ['AI & API Integrations', 'Data Analytics Dashboards', 'Security & Performance Audit'],
      },
    ],
    techBlueprint: [
      {
        layer: 'Experience Layer',
        stack: 'React • Next.js • TypeScript • Tailwind • Motion Physics',
        benchmark: '60 FPS Interaction Fluidity',
      },
      {
        layer: 'Mobile & Native Core',
        stack: 'React Native • Swift • Kotlin • Biometric Auth • Offline Sync',
        benchmark: 'Zero-Jank Native Navigation',
      },
      {
        layer: 'Cloud & Intelligence',
        stack: 'Node.js • PostgreSQL • Edge Functions • AI Automation Pipelines',
        benchmark: 'Sub-50ms Edge API Response',
      },
    ],
    ctaLabel: 'Start a Software or Web Project',
  },
  {
    id: 'baby',
    index: '03',
    code: 'ORVA / BBY—03',
    name: 'ORVA BABY',
    shortName: 'BABY',
    tagline: 'Poetic Newborn Artistry & Heirloom Family Memories',
    summary:
      'Newborn photography, organic baby milestone sessions, intimate family portraits, and bespoke fine-art keepsake collections.',
    description:
      'Fleeting first breaths preserved as museum-grade art. ORVA BABY is a calm, warm, temperature-controlled sanctuary dedicated to newborn safety, organic textures, natural warm tones, and timeless family storytelling.',
    theme: 'cream', // Warm Cream, Caramel & Cinnamon gentle luxury mood
    accentHex: '#783F2B',
    bgHex: '#F5E9DF',
    cardBgHex: '#EBE0D5',
    heroImage:
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1400&q=85',
    secondaryImage:
      'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1000&q=80',
    metrics: [
      { value: '100%', label: 'Certified Newborn Safety' },
      { value: '27°C', label: 'Soothing Warm Studio Climate' },
      { value: 'Archival', label: 'Italian Linen Heirloom Albums' },
    ],
    services: [
      {
        title: 'Newborn Photography',
        code: 'B.01',
        description:
          'Gentle, baby-led sessions ideally captured within the first 5 to 18 days of life using organic cashmere wraps, warm neutral props, and soft directional light.',
        deliverables: ['Baby-Led Posing & Safety', 'Organic Cashmere & Linen Styling', 'Hand-Retouched Fine Art Gallery'],
      },
      {
        title: 'Baby Photoshoots',
        code: 'B.02',
        description:
          'Celebrating every precious milestone—from tummy-time smiles at 4 months to sitting up at 7 months and first-year cake & portrait celebrations.',
        deliverables: ['Milestone Wardrobe Curation', 'Expressive Candid Portraits', 'Digital & Print Keepsakes'],
      },
      {
        title: 'Family Memories',
        code: 'B.03',
        description:
          'Intimate, unhurried portraits with parents and siblings focused on genuine connection, tender touch, and timeless warm-toned aesthetics.',
        deliverables: ['Parent & Sibling Inclusion', 'Styling Consultation', 'Museum-Grade Wall Frames'],
      },
      {
        title: 'Special Photography Sessions',
        code: 'B.04',
        description:
          'Maternity couture sessions, golden-hour outdoor family stories, and bespoke first-year membership collections documenting growth from bump to first steps.',
        deliverables: ['Maternity & First-Year Plans', 'Private Viewing Reveal', 'Handbound Heirloom Album'],
      },
    ],
    sanctuaryFeatures: [
      {
        title: 'Certified Newborn Care & Safety',
        detail: 'Every pose is baby-led and supported by trained specialists in a sanitized, soothing 27°C studio.',
      },
      {
        title: 'Curated Organic Wardrobe',
        detail: 'Hand-dyed merino wools, raw linens, and warm caramel/cream textures provided for baby and mother.',
      },
      {
        title: 'Archival Heirloom Print House',
        detail: 'Museum-grade cotton rag prints and handcrafted Italian linen albums built to last generations.',
      },
    ],
    ctaLabel: 'Reserve a Newborn or Baby Session',
  },
];

export const PORTFOLIO_PROJECTS = [
  {
    id: 'monolith-podcast-network',
    title: 'The Monolith Executive Podcast',
    division: 'media',
    divisionLabel: 'ORVA MEDIA',
    category: 'Podcast & Studio Production',
    year: '2026',
    client: 'Monolith Capital Group',
    image:
      'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=85',
    summary:
      'Custom 4-camera dark-walnut studio set, spatial audio engineering, and a 24-episode video series reaching 2.4M organic views.',
    deliverables: ['4K Multi-Cam Production', 'Custom Acoustic Set', '60+ Vertical Shorts'],
    outcome: 'Ranked #3 in Business & Investing within 6 weeks of launch.',
  },
  {
    id: 'aurelia-private-banking-app',
    title: 'Aurelia Private Wealth Platform',
    division: 'dev',
    divisionLabel: 'ORVA DEV',
    category: 'Web & Mobile Application',
    year: '2026',
    client: 'Aurelia Zurich',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
    summary:
      'Biometric iOS/Android client portal and real-time portfolio visualization suite engineered with military-grade encryption.',
    deliverables: ['React Native iOS/Android', 'Next.js Web Portal', 'Design System'],
    outcome: '99.98% uptime with a 4.9★ App Store rating across 18,000 private clients.',
  },
  {
    id: 'elodie-first-days-collection',
    title: 'Baby Élodie — Day Nine in Linen',
    division: 'baby',
    divisionLabel: 'ORVA BABY',
    category: 'Newborn Fine Art Session',
    year: '2026',
    client: 'The Laurent Family',
    image:
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=85',
    summary:
      'A serene morning newborn and maternal connection session styled in raw oat linen, warm caramel wraps, and soft window light.',
    deliverables: ['35 Fine Art Portraits', 'Italian Espresso Linen Album', 'Framed Cotton Prints'],
    outcome: 'Preserved as a bespoke 40-page heirloom collection for three generations.',
  },
  {
    id: 'maison-kora-brand-film',
    title: 'Maison Kora — Architectural Scent',
    division: 'media',
    divisionLabel: 'ORVA MEDIA',
    category: 'Commercial Film & Photography',
    year: '2026',
    client: 'Maison Kora Paris',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85',
    summary:
      'Macro anamorphic product cinematography and medium-format still life campaign celebrating artisanal botanical perfumery.',
    deliverables: ['60s Cinema Director Cut', '24 Key Campaign Stills', 'Sound Design'],
    outcome: '310% increase in flagship launch engagement across Europe & MENA.',
  },
  {
    id: 'velour-atelier-commerce',
    title: 'Velour Atelier Headless Flagship',
    division: 'dev',
    divisionLabel: 'ORVA DEV',
    category: 'Luxury E-Commerce & Custom Software',
    year: '2025',
    client: 'Velour Milan',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    summary:
      'Editorial headless storefront with interactive 3D fabric inspection, bespoke sizing AI, and global multi-currency checkout.',
    deliverables: ['Headless Commerce', 'Custom ERP Bridge', 'Interactive Lookbook'],
    outcome: '+64% conversion rate uplift and 0.6s average page transition speed.',
  },
  {
    id: 'noah-milestone-first-year',
    title: 'Little Noah — The First Chapter',
    division: 'baby',
    divisionLabel: 'ORVA BABY',
    category: 'Baby Milestone & Family Story',
    year: '2026',
    client: 'The Haddad Family',
    image:
      'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1200&q=85',
    summary:
      'A three-part first-year visual chronicle capturing newborn stillness, six-month laughter, and first birthday family portraits.',
    deliverables: ['3 Milestone Sessions', 'Custom Wall Gallery Trio', 'Cinema Keepsake Reel'],
    outcome: 'Curated into a matching wall installation for the family residence.',
  },
  {
    id: 'echoes-in-espresso-studio',
    title: 'Echoes Cultural Dialogues',
    division: 'media',
    divisionLabel: 'ORVA MEDIA',
    category: 'Studio Production & Visual Identity',
    year: '2025',
    client: 'Echoes Arts Foundation',
    image:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=85',
    summary:
      'Intimate long-form roundtable recorded in ORVA Suite A with live cinema grading and archival portrait documentation.',
    deliverables: ['Live Multi-Cam Mastering', 'Portrait Essay', 'Podcast Distribution'],
    outcome: 'Featured in international design and cultural journals.',
  },
  {
    id: 'solis-hospitality-os',
    title: 'Solis Sanctuary Concierge OS',
    division: 'dev',
    divisionLabel: 'ORVA DEV',
    category: 'Custom Software & Mobile App',
    year: '2026',
    client: 'Solis Boutique Resorts',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85',
    summary:
      'End-to-end guest experience ecosystem uniting keyless suite entry, private dining reservations, and staff dispatch tablets.',
    deliverables: ['Guest Mobile App', 'Staff Dispatch Cloud', 'IoT Suite Key Integration'],
    outcome: 'Deployed across 7 luxury properties with 94% guest adoption.',
  },
  {
    id: 'claire-maternity-and-newborn',
    title: 'Golden Hour Motherhood & Newborn',
    division: 'baby',
    divisionLabel: 'ORVA BABY',
    category: 'Special Photography Session',
    year: '2026',
    client: 'Claire & Julien',
    image:
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=85',
    summary:
      'Paired editorial maternity silhouette session and intimate newborn homecoming portraits in warm monochrome and caramel tones.',
    deliverables: ['Maternity + Newborn Pair', 'Silk-Bound Collector Box', 'Fine Art Prints'],
    outcome: 'Exhibited in the ORVA Annual Print Showcase.',
  },
];

export const ABOUT_CONTENT = {
  storyTitle: 'One House. Three Disciplines. Uncompromising Craft.',
  storyLead:
    'ORVA was founded on a singular conviction: whether we are producing a broadcast flagship show, engineering mission-critical software, or photographing a newborn’s first week of life, the standard of care and aesthetic restraint must be extraordinary.',
  storyParagraphs: [
    'Most agencies fragment creativity into disconnected silos—technical developers who overlook emotion, or visual studios that lack digital architecture. ORVA bridges these worlds under one unified, luxury house.',
    'From the warm acoustic timber of ORVA MEDIA, to the precision codebases of ORVA DEV, to the serene, sunlit linen sanctuary of ORVA BABY, every touchpoint is guided by warmth, clarity, and timeless permanence.',
  ],
  vision:
    'To redefine the modern creative house—where high-technology, cinema-grade media, and deeply human family artistry coexist under one iconic signature.',
  mission:
    'To transform fleeting ideas and life moments into enduring digital, visual, and tactile experiences through meticulous craft, warm hospitality, and technical mastery.',
  approachSteps: [
    {
      step: '01',
      title: 'Immersion & Curation',
      description:
        'We listen deeply to understand the emotional core, strategic objective, or family milestone before a single lens, line of code, or light is set.',
    },
    {
      step: '02',
      title: 'Architectural Direction',
      description:
        'Our directors, engineers, and photographers craft a bespoke blueprint—defining visual tone, acoustic/technical architecture, and tactile styling.',
    },
    {
      step: '03',
      title: 'Precision Execution',
      description:
        'Whether on our soundstage, inside our code repositories, or in our heated newborn studio, every detail is executed with calm, unhurried mastery.',
    },
    {
      step: '04',
      title: 'Enduring Delivery',
      description:
        'Every project concludes with museum-grade polish: color-calibrated masters, scalable cloud deployments, or archival heirloom albums.',
    },
  ],
  whyChooseUs: [
    {
      title: 'Unified Luxury Aesthetic',
      description:
        'Your brand media, digital platform, and visual storytelling share a cohesive, elevated editorial language.',
    },
    {
      title: 'Proprietary Flagship Studios',
      description:
        'Purpose-built acoustic podcast suites and climate-controlled newborn ateliers equipped with world-class cinema & medium-format gear.',
    },
    {
      title: 'Senior-Only Craftsmanship',
      description:
        'Every commission is led directly by senior producers, principal software architects, and certified newborn portrait specialists.',
    },
    {
      title: 'Bespoke Concierge Experience',
      description:
        'From private set styling and technical roadmapping to heirloom album framing, we handle every detail end to end.',
    },
  ],
};

export const INQUIRY_CONFIG = {
  media: {
    id: 'media',
    label: 'ORVA MEDIA',
    subtitle: 'Podcast Studio, Commercial Photography & Video Production',
    services: [
      'Podcast Production (Audio + 4K Multi-Cam)',
      'Professional Studio Rental & Engineering',
      'Commercial & Editorial Photography',
      'Brand Film & Video Content Production',
      'Full Retainer Content Partnership',
    ],
    timelineLabel: 'Preferred Production Window',
    timelines: ['Immediate (Within 2 Weeks)', 'This Month', 'Next Quarter', 'Ongoing Series'],
    placeholder:
      'Tell us about your podcast concept, photography campaign, or video production goals (number of episodes, studio requirements, target launch)...',
    whatsappPreFill:
      'Hello ORVA Concierge, I would like to inquire about ORVA MEDIA (Podcast / Studio / Photography / Video Production).',
  },
  dev: {
    id: 'dev',
    label: 'ORVA DEV',
    subtitle: 'Websites, Mobile Apps, Custom Software & Digital Solutions',
    services: [
      'Luxury Website / Headless E-Commerce',
      'iOS & Android Mobile Application',
      'Custom Software / SaaS Platform',
      'Digital Solutions, AI & API Integration',
      'UI/UX Design System & Architecture Audit',
    ],
    timelineLabel: 'Target Launch Horizon',
    timelines: ['1–2 Months (Sprint)', '2–4 Months (Flagship)', '4+ Months (Enterprise)', 'Immediate Consultation'],
    placeholder:
      'Share your product vision, platform requirements, target users, or existing systems you would like ORVA DEV to architect or transform...',
    whatsappPreFill:
      'Hello ORVA Concierge, I would like to inquire about ORVA DEV (Website / Mobile App / Custom Software Development).',
  },
  baby: {
    id: 'baby',
    label: 'ORVA BABY',
    subtitle: 'Newborn Photography, Baby Milestones & Family Memories',
    services: [
      'Newborn Signature Session (Days 5–18)',
      'Baby Milestone Session (3–12 Months)',
      'Intimate Family Memories Portrait Session',
      'Maternity & Newborn Collector Pairing',
      'First-Year Heirloom Membership',
    ],
    timelineLabel: 'Baby Due Date or Milestone Month',
    timelines: ['Baby Already Arrived', 'Due Within 1–2 Months', 'Due in 3–6 Months', 'Milestone / Family Session'],
    placeholder:
      'Share your baby’s due date or current age, whether parents/siblings will join, and the warm tones or heirloom keepsakes you envision...',
    whatsappPreFill:
      'Hello ORVA Concierge, I would like to inquire about ORVA BABY (Newborn / Baby Photoshoot / Family Session).',
  },
};
