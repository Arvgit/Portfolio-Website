import React, { useState } from 'react';

const MARS_SERVICES = [
  {
    id: '01',
    title: 'AI-Powered Brand Films',
    description:
      'End-to-end commercial narratives combining generative visuals, custom sound design, and cinema-grade color grading.',
  },
  {
    id: '02',
    title: 'Generative AI Storytelling',
    description:
      'Proprietary visual pipelines and character consistency workflows built to bring impossible worlds and concepts to screen.',
  },
  {
    id: '03',
    title: 'Interactive Brand Experiences',
    description:
      'Adaptive, real-time video narratives and spatial media installations tailored to audience interaction.',
  },
  {
    id: '04',
    title: 'AI Cinematic Marketing',
    description:
      'High-impact hero trailers, product launch films, and multi-format theatrical cuts engineered for modern campaigns.',
  },
];

const NEPTUNE_SERVICES = [
  {
    id: '01',
    title: 'Platform-Specific Content',
    description:
      'Tailored aspect ratios, pacing, and native visual hooks engineered specifically for Instagram Reels, YouTube Shorts, LinkedIn, and TikTok.',
  },
  {
    id: '02',
    title: 'AI-Driven Content Creation',
    description:
      'High-velocity generative pipelines producing studio-grade characters, motion graphics, and stylized visual worlds at scale.',
  },
  {
    id: '03',
    title: 'Contextually Relevant Content',
    description:
      'Culturally attuned storytelling and real-time trend adaptation designed to resonate authentically with niche digital communities.',
  },
  {
    id: '04',
    title: 'Performance Optimization with AI Analytics',
    description:
      'Predictive retention scoring, automated A/B creative variations, and scroll-stop telemetry to maximize watch time and conversions.',
  },
];

const JUPITER_SERVICES = [
  {
    id: '01',
    title: 'Maximize Marketing Impact',
    description:
      'High-converting creative matrices paired with predictive audience modeling to amplify campaign reach and brand recall.',
  },
  {
    id: '02',
    title: 'Data-Driven Decisions',
    description:
      'Real-time creative telemetry and multivariate testing loops that shift spend toward top-performing visual narratives.',
  },
  {
    id: '03',
    title: 'Market Analysis & Optimization',
    description:
      'Continuous competitive intelligence, cultural trend mapping, and automated asset refinement across channels.',
  },
  {
    id: '04',
    title: 'Scalable AI Campaigns',
    description:
      'Modular generative production systems built to localize, adapt, and deploy hundreds of on-brand variants effortlessly.',
  },
];

const VENUS_SERVICES = [
  {
    id: '01',
    title: 'AI-Driven Branding Frameworks',
    description:
      'Foundational brand architectures, generative prompt grammars, and visual rulesets built for consistency across human and AI workflows.',
  },
  {
    id: '02',
    title: 'Custom Design Systems',
    description:
      'Tokenized typography, color palettes, grid logic, and reusable UI/brand component libraries engineered for scale.',
  },
  {
    id: '03',
    title: 'Visual Identity Solutions',
    description:
      'Distinctive logos, motion signatures, art direction guidelines, and cohesive brand worlds crafted from the ground up.',
  },
  {
    id: '04',
    title: 'UI/UX & Interactive Assets',
    description:
      'Responsive web interfaces, spatial product showcases, and tactile digital experiences designed to captivate users.',
  },
];

const EARTH_SERVICES = [
  {
    id: '01',
    title: 'SEO & Search Visibility',
    description:
      'Technical search architecture, AI-assisted semantic content clusters, and high-intent organic acquisition strategies.',
  },
  {
    id: '02',
    title: 'Paid Media · Meta & Google',
    description:
      'Full-funnel performance campaigns pairing generative ad creative variations with algorithmic bidding and audience scaling.',
  },
  {
    id: '03',
    title: 'Social Media Marketing',
    description:
      'Always-on channel growth, creator seeding, and community distribution frameworks engineered for sustained organic reach.',
  },
  {
    id: '04',
    title: 'Performance Analytics',
    description:
      'Multi-touch attribution dashboards, cohort conversion tracking, and predictive ROI modeling across every growth channel.',
  },
];

const CAMPAIGN_STAGES = ['LAUNCH', 'LEARN', 'OPTIMIZE', 'SCALE'];

const PROCESS_STAGES = [
  {
    id: '01',
    title: 'Discover',
    description:
      'We study your brand, audience and goals to find the story worth telling.',
    positionClass: 'lg:top-[325px] lg:left-[8%]',
  },
  {
    id: '02',
    title: 'Imagine',
    description:
      'Concepts, worlds and treatments take shape around one clear idea.',
    positionClass: 'lg:top-[112px] lg:left-[20.5%]',
  },
  {
    id: '03',
    title: 'Create',
    description:
      'Human craft and AI tools build the films, visuals and assets.',
    positionClass: 'lg:top-[44px] lg:left-[50%]',
  },
  {
    id: '04',
    title: 'Refine',
    description:
      'We review, iterate and polish until every frame earns its place.',
    positionClass: 'lg:top-[112px] lg:left-[79.5%]',
  },
  {
    id: '05',
    title: 'Launch',
    description:
      'The work goes live across the platforms that matter to you.',
    positionClass: 'lg:top-[325px] lg:left-[92%]',
  },
];

const ServiceAccordion = ({
  items,
  openIndex,
  onToggle,
  accentClass = 'text-[#C87D4B]',
}) => (
  <div className="border-t border-white/10 divide-y divide-white/10 mb-10 max-w-lg">
    {items.map((item, idx) => {
      const isOpen = openIndex === idx;
      return (
        <div key={item.id} className="py-3.5 transition-colors">
          <button
            type="button"
            onClick={() => onToggle(idx)}
            className="w-full flex items-center justify-between text-left group cursor-pointer"
          >
            <div className="flex items-center gap-5 transition-transform duration-300 group-hover:translate-x-1">
              <span
                className={`text-[10px] font-mono tracking-[0.2em] transition-transform duration-300 group-hover:scale-110 ${accentClass}`}
              >
                {item.id}
              </span>
              <span className="text-[13.5px] sm:text-[14px] text-neutral-200 group-hover:text-white transition-colors duration-300">
                {item.title}
              </span>
            </div>
            <span
              className={`text-neutral-500 group-hover:text-[#E5B84B] text-sm transition-all duration-300 ${
                isOpen ? 'rotate-45 text-[#E5B84B] scale-110' : 'group-hover:scale-110'
              }`}
            >
              +
            </span>
          </button>

          <div
            className={`grid transition-all duration-300 ease-out ${
              isOpen ? 'grid-rows-[1fr] opacity-100 mt-2.5' : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className="overflow-hidden">
              <p className="pl-9 pr-4 text-xs leading-relaxed text-neutral-400">
                {item.description}
              </p>
            </div>
          </div>
        </div>
      );
    })}
  </div>
);

const Section = ({ onStartMission }) => {
  const [marsOpenIndex, setMarsOpenIndex] = useState(null);
  const [neptuneOpenIndex, setNeptuneOpenIndex] = useState(null);
  const [jupiterOpenIndex, setJupiterOpenIndex] = useState(null);
  const [venusOpenIndex, setVenusOpenIndex] = useState(null);
  const [earthOpenIndex, setEarthOpenIndex] = useState(null);

  const [activeCampaignStage, setActiveCampaignStage] = useState(1);
  const [activeStage, setActiveStage] = useState(2);

  const toggleMarsItem = (idx) => {
    setMarsOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const toggleNeptuneItem = (idx) => {
    setNeptuneOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const toggleJupiterItem = (idx) => {
    setJupiterOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const toggleVenusItem = (idx) => {
    setVenusOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const toggleEarthItem = (idx) => {
    setEarthOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const handleMissionClick = () => {
    if (typeof onStartMission === 'function') {
      onStartMission();
      return;
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const arcTotalLength = 1260;
  const stageProgressRatios = [0, 0.25, 0.5, 0.75, 1];
  const strokeDashoffset =
    arcTotalLength * (1 - stageProgressRatios[activeStage]);

  const flightPlanOrbits = [
    { rx: 250, ry: 88, stroke: 'rgba(255, 255, 255, 0.08)' },
    { rx: 325, ry: 115, stroke: 'rgba(229, 184, 75, 0.14)' },
    { rx: 405, ry: 145, stroke: 'rgba(255, 255, 255, 0.07)' },
    { rx: 490, ry: 176, stroke: 'rgba(229, 184, 75, 0.11)' },
    { rx: 580, ry: 208, stroke: 'rgba(255, 255, 255, 0.06)' },
    { rx: 675, ry: 242, stroke: 'rgba(255, 255, 255, 0.045)' },
  ];

  return (
    <>
      {/* SECTION 01: MARS — AI BRAND FILMS */}
      <section className="relative w-full min-h-screen bg-[#040406] text-white overflow-hidden flex items-center py-20 select-none">
        <div
          className="absolute inset-0 opacity-45 pointer-events-none motion-safe:animate-pulse"
          style={{
            animationDuration: '7s',
            backgroundImage: `
              radial-gradient(1px 1px at 40px 60px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 150px 190px, rgba(255,255,255,0.75), rgba(0,0,0,0)),
              radial-gradient(1.5px 1.5px at 290px 90px, rgba(255,255,255,0.85), rgba(0,0,0,0)),
              radial-gradient(1px 1px at 410px 260px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 520px 140px, rgba(255,255,255,0.6), rgba(0,0,0,0))
            `,
            backgroundSize: '560px 320px',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[4%] top-[10%] text-[260px] md:text-[340px] font-bold leading-none tracking-tighter text-transparent select-none opacity-25 motion-safe:animate-pulse"
          style={{
            animationDuration: '9s',
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.08)',
          }}
        >
          01
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[12%] top-[15%] w-[680px] h-[340px] rounded-full border border-white/[0.06] -rotate-[24deg] transition-transform duration-1000"
        />

        {/* Mars Planet Sphere with gentle ambient float */}
        <div className="pointer-events-none absolute -right-24 md:right-[4%] top-[8%] w-[440px] h-[440px] sm:w-[540px] sm:h-[540px] lg:w-[610px] lg:h-[610px] rounded-full motion-safe:animate-bounce" style={{ animationDuration: '8s' }}>
          <div
            className="w-full h-full rounded-full relative overflow-hidden transition-transform duration-700"
            style={{
              background:
                'radial-gradient(circle at 32% 28%, #f4a47e 0%, #d4653b 28%, #8f3217 62%, #240903 90%, #050202 100%)',
              boxShadow:
                'inset -65px -55px 110px rgba(0, 0, 0, 0.94), inset 14px 14px 36px rgba(255, 200, 165, 0.45), -10px -10px 45px rgba(224, 110, 62, 0.25)',
            }}
          >
            <div
              className="absolute inset-0 opacity-45 mix-blend-multiply"
              style={{
                backgroundImage: `
                  radial-gradient(ellipse at 42% 38%, rgba(45, 12, 5, 0.85) 0%, transparent 24%),
                  radial-gradient(ellipse at 64% 52%, rgba(30, 8, 3, 0.9) 0%, transparent 32%),
                  radial-gradient(circle at 30% 60%, rgba(55, 16, 6, 0.7) 0%, transparent 18%),
                  radial-gradient(circle at 52% 26%, rgba(60, 18, 8, 0.65) 0%, transparent 14%),
                  radial-gradient(circle at 48% 46%, rgba(255, 180, 140, 0.25) 0%, transparent 8%)
                `,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-orange-200/15" />
          </div>
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.26em] uppercase mb-8">
              <div className="flex items-center gap-2.5 text-[#D97742]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D97742] animate-ping" />
                <span>PLANET 01</span>
                <span className="text-neutral-600">·</span>
                <span>MARS</span>
              </div>
              <span className="text-neutral-500">01 / ROOSTER</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.02em] leading-[1.08] text-white mb-5">
              AI Brand Films
            </h2>

            <p className="font-serif italic text-lg sm:text-[19px] leading-[1.45] text-[#C87D4B] mb-6">
              Stories That Feel Real.
              <br />
              Worlds Beyond Imagination.
            </p>

            <p className="text-[13.5px] sm:text-[14px] leading-[1.75] text-neutral-400 font-light max-w-md mb-10">
              We craft AI-powered brand films that pair cinematic storytelling
              with generative technology, so your brand gets a story built for the
              big screen without big-screen limits.
            </p>

            <ServiceAccordion
              items={MARS_SERVICES}
              openIndex={marsOpenIndex}
              onToggle={toggleMarsItem}
              accentClass="text-[#C87D4B]"
            />

            <div>
              <button
                type="button"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#6E472B] bg-[#0B0908]/90 hover:border-[#D97742] hover:bg-[#19110B] hover:scale-[1.03] active:scale-[0.98] hover:shadow-[0_0_24px_rgba(217,119,66,0.28)] transition-all duration-300 text-[10.5px] font-mono tracking-[0.24em] text-[#D97742] uppercase cursor-pointer"
              >
                <span>EXPLORE SERVICE</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end lg:pt-48">
            <div className="relative w-full max-w-[660px] ml-auto -rotate-[3deg] transition-all duration-500 hover:-rotate-[1deg] hover:-translate-y-1.5">
              <div className="flex items-center justify-between text-[9px] font-mono tracking-[0.22em] text-neutral-300/80 uppercase mb-2 px-1">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5 text-white">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
                    </span>
                    REC
                  </span>
                  <span className="text-neutral-400">00:00:24</span>
                  <span className="text-neutral-600">·</span>
                  <span className="text-neutral-400">2.39 : 1</span>
                </div>
                <span className="text-neutral-300/75">
                  CONTENAISSANCE / AI BRAND FILMS
                </span>
              </div>

              <div className="bg-[#09090B]/95 border border-white/15 rounded-sm p-2 shadow-[0_25px_60px_rgba(0,0,0,0.9)] hover:border-[#D97742]/40 transition-colors duration-300 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-2 px-1 pb-2">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <div
                      key={`top-${i}`}
                      className="h-2.5 flex-1 bg-[#1B1B1F] rounded-[1px] border border-white/5"
                    />
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="relative aspect-[16/11] bg-neutral-900 overflow-hidden group cursor-pointer">
                    <img
                      src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80"
                      alt="AI Brand Film Scene 1"
                      className="w-full h-full object-cover brightness-90 group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-amber-200/20" />
                    <span className="absolute top-2 left-2 text-[9px] font-bold tracking-wider text-white/80">
                      R
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/40 flex items-center justify-center group-hover:scale-110 group-hover:border-[#D97742] transition-all duration-300">
                        <span className="absolute inset-0 rounded-full border border-[#D97742]/40 opacity-0 group-hover:opacity-100 group-hover:animate-ping" />
                        <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[9px] border-l-white border-b-[5px] border-b-transparent ml-0.5 transition-transform duration-300 group-hover:scale-110" />
                      </div>
                    </div>
                  </div>

                  <div className="relative aspect-[16/11] bg-neutral-900 overflow-hidden group cursor-pointer">
                    <img
                      src="https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=600&q=80"
                      alt="AI Brand Film Macro Portrait"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>

                  <div className="relative aspect-[16/11] bg-neutral-900 overflow-hidden grid grid-rows-2 gap-1 group cursor-pointer">
                    <div className="relative overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80"
                        alt="Editorial Frame Top"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <span className="absolute bottom-1 left-1.5 px-1 bg-white/85 text-black text-[6px] font-mono uppercase">
                        AI CINEMA CUT
                      </span>
                    </div>
                    <div className="relative overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=80"
                        alt="Editorial Frame Bottom"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <span className="absolute bottom-1 left-1.5 px-1 bg-white/85 text-black text-[6px] font-mono uppercase">
                        DIRECTOR REEL
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 px-1 pt-2">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <div
                      key={`bot-${i}`}
                      className="h-2.5 flex-1 bg-[#1B1B1F] rounded-[1px] border border-white/5"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: NEPTUNE — DIGITAL-FIRST CONTENT */}
      <section className="relative w-full min-h-screen bg-[#040406] text-white overflow-hidden flex items-center py-20 select-none">
        <div
          className="absolute inset-0 opacity-45 pointer-events-none motion-safe:animate-pulse"
          style={{
            animationDuration: '8s',
            backgroundImage: `
              radial-gradient(1px 1px at 50px 80px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 180px 210px, rgba(255,255,255,0.75), rgba(0,0,0,0)),
              radial-gradient(1.5px 1.5px at 340px 110px, rgba(255,255,255,0.85), rgba(0,0,0,0)),
              radial-gradient(1px 1px at 460px 290px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 610px 160px, rgba(255,255,255,0.6), rgba(0,0,0,0))
            `,
            backgroundSize: '640px 340px',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[4%] top-[8%] text-[260px] md:text-[350px] font-bold leading-none tracking-tighter text-transparent select-none opacity-25"
          style={{
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.08)',
          }}
        >
          02
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[22%] top-[42%] w-[980px] h-[280px] rounded-full border border-white/[0.08] rotate-[16deg] z-10"
        />

        <div className="pointer-events-none absolute -left-36 sm:-left-28 lg:-left-20 top-[4%] w-[460px] h-[460px] sm:w-[580px] sm:h-[580px] lg:w-[660px] lg:h-[660px] rounded-full">
          <div
            className="w-full h-full rounded-full relative overflow-hidden"
            style={{
              background:
                'radial-gradient(circle at 68% 32%, #8ab4f8 0%, #3b6fd8 32%, #1d3c8a 64%, #08122e 92%, #030612 100%)',
              boxShadow:
                'inset 60px -50px 120px rgba(0, 0, 0, 0.92), inset -16px 14px 40px rgba(165, 205, 255, 0.45), 12px -8px 55px rgba(59, 111, 216, 0.28)',
            }}
          >
            <div
              className="absolute inset-0 opacity-35 mix-blend-screen"
              style={{
                backgroundImage:
                  'linear-gradient(195deg, transparent 20%, rgba(147, 197, 253, 0.35) 38%, transparent 52%, rgba(96, 165, 250, 0.25) 68%, transparent 82%)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/30 to-transparent" />
          </div>
        </div>

        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative h-[520px] sm:h-[580px] flex items-center justify-center">
            {/* Top-Right Phone Mockup */}
            <div className="absolute top-0 right-[8%] sm:right-[14%] w-[165px] sm:w-[185px] aspect-[9/18.5] rounded-[28px] bg-[#0B0C10] p-[6px] border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.9)] transition-all duration-500 hover:-translate-y-2 hover:border-[#8ab4f8]/50 group">
              <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-neutral-900">
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-12 h-3 bg-black rounded-full z-20" />
                <span className="absolute top-3 left-3 z-20 text-[10px] font-bold text-amber-300/90">
                  ∞
                </span>
                <img
                  src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=500&q=80"
                  alt="Cosmic Reel"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                <div className="absolute bottom-6 right-3 w-6 h-6 rounded-full bg-red-500/90 flex items-center justify-center text-[11px] shadow-lg animate-bounce" style={{ animationDuration: '2.4s' }}>
                  ♥
                </div>
              </div>
            </div>

            {/* Floating Notification Pill with subtle bounce */}
            <div className="absolute top-[27%] left-[8%] sm:left-[12%] z-30 flex items-center gap-2 px-4 py-2 rounded-full bg-[#141311]/95 border border-[#8C6D32]/60 shadow-[0_10px_30px_rgba(0,0,0,0.85)] backdrop-blur-md motion-safe:animate-bounce hover:scale-105 transition-transform duration-300" style={{ animationDuration: '3.6s' }}>
              <span className="text-[#E5B84B] text-xs animate-spin" style={{ animationDuration: '6s' }}>✦</span>
              <span className="text-[11px] font-medium tracking-wide text-neutral-200">
                New drop is live
              </span>
            </div>

            {/* Center-Left Phone Mockup */}
            <div className="absolute top-[34%] left-[4%] sm:left-[8%] z-20 flex flex-col items-center transition-all duration-500 hover:-translate-y-2 group">
              <div className="w-[180px] sm:w-[205px] aspect-[4/5.2] rounded-[26px] bg-[#0B0C10] p-[6px] border border-[#C89F42]/50 group-hover:border-[#E5B84B] shadow-[0_30px_70px_rgba(0,0,0,0.95)] transition-colors duration-300">
                <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-neutral-900">
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-2.5 bg-black rounded-full z-20" />
                  <img
                    src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=500&q=80"
                    alt="Festive AI Feed Post"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20" />
                  <div className="absolute bottom-9 right-3 w-6 h-6 rounded-full bg-red-500/90 flex items-center justify-center text-[11px] shadow-lg group-hover:scale-125 transition-transform duration-300">
                    ♥
                  </div>
                  <div className="absolute bottom-2.5 inset-x-3 text-[9px] text-white/90 font-medium truncate">
                    Every year, they wait for
                  </div>
                </div>
              </div>
              <span className="mt-3 text-[8.5px] font-mono tracking-[0.28em] text-neutral-500 uppercase">
                FEED · 4:5
              </span>
            </div>

            {/* Bottom-Right Phone Mockup */}
            <div className="absolute -bottom-4 right-[4%] sm:right-[10%] z-20 flex flex-col items-center transition-all duration-500 hover:-translate-y-2 group">
              <div className="w-[165px] sm:w-[180px] aspect-[9/17.5] rounded-[28px] bg-[#0B0C10] p-[6px] border border-white/15 group-hover:border-[#8ab4f8]/50 shadow-[0_30px_70px_rgba(0,0,0,0.95)] transition-colors duration-300">
                <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-neutral-900">
                  <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-12 h-2.5 bg-black rounded-full z-20" />
                  <img
                    src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80"
                    alt="Cinematic Creature Reel"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                  <div className="absolute bottom-8 right-3 w-6 h-6 rounded-full bg-red-500/90 flex items-center justify-center text-[11px] shadow-lg group-hover:scale-125 transition-transform duration-300">
                    ♥
                  </div>
                  <div className="absolute bottom-3 inset-x-3 h-[2px] bg-white/25 rounded-full overflow-hidden">
                    <div className="w-2/3 h-full bg-white animate-pulse" />
                  </div>
                </div>
              </div>
              <span className="mt-3 text-[8.5px] font-mono tracking-[0.28em] text-neutral-500 uppercase">
                REEL · 9:16
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col lg:pl-8">
            <div className="flex items-center gap-2.5 text-[10px] font-mono tracking-[0.26em] text-[#C89F42] uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C89F42] animate-pulse" />
              <span>PLANET 02</span>
              <span className="text-neutral-600">·</span>
              <span>NEPTUNE</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.02em] leading-[1.08] text-white mb-5">
              Digital-First Content
            </h2>

            <p className="font-serif italic text-lg sm:text-[19px] leading-[1.45] text-[#C89F42] mb-6">
              Made for the Scroll.
              <br />
              Built to Make an Impact.
            </p>

            <p className="text-[13.5px] sm:text-[14px] leading-[1.75] text-neutral-400 font-light max-w-md mb-10">
              We create platform-native, AI-powered content designed to stop the
              scroll, spark conversations, and connect brands with audiences
              across today&apos;s digital landscape.
            </p>

            <ServiceAccordion
              items={NEPTUNE_SERVICES}
              openIndex={neptuneOpenIndex}
              onToggle={toggleNeptuneItem}
              accentClass="text-[#C89F42]"
            />

            <div>
              <button
                type="button"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#6E5623] bg-[#0B0A08]/90 hover:border-[#C89F42] hover:bg-[#17130A] hover:scale-[1.03] active:scale-[0.98] hover:shadow-[0_0_24px_rgba(200,159,66,0.25)] transition-all duration-300 text-[10.5px] font-mono tracking-[0.24em] text-[#C89F42] uppercase cursor-pointer"
              >
                <span>EXPLORE SERVICE</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-5 inset-x-0 z-20 max-w-[1440px] mx-auto px-8 md:px-16 flex items-end justify-between pointer-events-none">
          <div className="border-l border-white/25 pl-3 text-[9px] font-mono tracking-[0.24em] uppercase leading-relaxed">
            <div className="text-neutral-300">02 / 06</div>
            <div className="text-neutral-400">SERVICE WORLDS</div>
            <div className="text-neutral-600">NEPTUNE · ORBIT 2</div>
          </div>

          <div className="hidden sm:block text-[8.5px] font-mono tracking-[0.28em] text-neutral-600 uppercase">
            LAYERS DRIFT AT DIFFERENT SCROLL SPEEDS
          </div>

          <div className="w-24" />
        </div>
      </section>

      {/* SECTION 03: JUPITER — AI-POWERED CAMPAIGNS */}
      <section className="relative w-full min-h-screen bg-[#040406] text-white overflow-hidden flex items-center py-24 select-none">
        <div
          className="absolute inset-0 opacity-45 pointer-events-none motion-safe:animate-pulse"
          style={{
            animationDuration: '7.5s',
            backgroundImage: `
              radial-gradient(1px 1px at 45px 75px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 170px 205px, rgba(255,255,255,0.75), rgba(0,0,0,0)),
              radial-gradient(1.5px 1.5px at 320px 100px, rgba(255,255,255,0.85), rgba(0,0,0,0)),
              radial-gradient(1px 1px at 480px 270px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 620px 150px, rgba(255,255,255,0.6), rgba(0,0,0,0))
            `,
            backgroundSize: '640px 340px',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[4%] top-[8%] text-[260px] md:text-[340px] font-bold leading-none tracking-tighter text-transparent select-none opacity-25"
          style={{
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.08)',
          }}
        >
          03
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[10%] w-[720px] h-[360px] rounded-full border border-white/[0.06] -rotate-[22deg]"
        />

        <div className="pointer-events-none absolute -right-28 md:right-[2%] top-[6%] w-[460px] h-[460px] sm:w-[560px] sm:h-[560px] lg:w-[640px] lg:h-[640px] rounded-full">
          <div
            className="w-full h-full rounded-full relative overflow-hidden"
            style={{
              background:
                'radial-gradient(circle at 28% 26%, #f5ebd9 0%, #d4be98 28%, #8f7453 60%, #261b12 90%, #050403 100%)',
              boxShadow:
                'inset -75px -60px 125px rgba(0, 0, 0, 0.95), inset 16px 14px 40px rgba(255, 244, 224, 0.5), -12px -10px 50px rgba(212, 190, 152, 0.22)',
            }}
          >
            <div
              className="absolute inset-0 opacity-65 mix-blend-multiply -rotate-[12deg] scale-125"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  180deg,
                  rgba(78, 54, 34, 0.55) 0px,
                  rgba(78, 54, 34, 0.55) 18px,
                  rgba(235, 220, 196, 0.2) 18px,
                  rgba(235, 220, 196, 0.2) 34px,
                  rgba(115, 82, 54, 0.65) 34px,
                  rgba(115, 82, 54, 0.65) 56px,
                  rgba(210, 188, 156, 0.25) 56px,
                  rgba(210, 188, 156, 0.25) 74px
                )`,
              }}
            />

            <div
              className="absolute top-[34%] left-[36%] w-16 h-10 rounded-full opacity-55 blur-[2px] -rotate-[12deg] motion-safe:animate-pulse"
              style={{
                animationDuration: '4.5s',
                background:
                  'radial-gradient(circle, #c48b66 0%, #7c4d32 65%, transparent 100%)',
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/35 to-black/95" />
          </div>
        </div>

        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.26em] uppercase mb-8">
              <div className="flex items-center gap-2.5 text-[#C89F42]">
                <span>PLANET 03</span>
                <span className="text-neutral-600">·</span>
                <span>JUPITER</span>
              </div>
              <span className="text-neutral-500">03 / STAGE</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.02em] leading-[1.08] text-white mb-5">
              AI-Powered
              <br />
              Campaigns
            </h2>

            <p className="font-serif italic text-lg sm:text-[19px] leading-[1.45] text-[#C89F42] mb-6">
              Creative Intelligence.
              <br />
              Measurable Impact.
            </p>

            <p className="text-[13.5px] sm:text-[14px] leading-[1.75] text-neutral-400 font-light max-w-md mb-10">
              We blend AI-powered creativity, audience intelligence, and
              performance-driven strategies to build smarter campaigns that
              connect with the right people and deliver meaningful results.
            </p>

            <ServiceAccordion
              items={JUPITER_SERVICES}
              openIndex={jupiterOpenIndex}
              onToggle={toggleJupiterItem}
              accentClass="text-[#C89F42]"
            />

            <div>
              <button
                type="button"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#6E5623] bg-[#0B0A08]/90 hover:border-[#C89F42] hover:bg-[#17130A] hover:scale-[1.03] active:scale-[0.98] hover:shadow-[0_0_24px_rgba(200,159,66,0.25)] transition-all duration-300 text-[10.5px] font-mono tracking-[0.24em] text-[#C89F42] uppercase cursor-pointer"
              >
                <span>EXPLORE SERVICE</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative flex flex-col items-center lg:items-start lg:pl-8">
            <div className="w-full max-w-[330px] rounded-lg bg-[#0A0B0E]/90 border border-white/15 p-4 mb-5 shadow-[0_20px_50px_rgba(0,0,0,0.85)] hover:border-white/25 transition-colors duration-300 backdrop-blur-md">
              <div className="flex items-center gap-2 text-[8.5px] font-mono tracking-[0.22em] text-neutral-300 uppercase pb-3 border-b border-white/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_8px_#4ADE80]" />
                </span>
                <span>CAMPAIGN INTELLIGENCE</span>
                <span className="text-neutral-600">·</span>
                <span className="text-emerald-400/90">LIVE</span>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-3">
                {CAMPAIGN_STAGES.map((stage, idx) => {
                  const isActive = activeCampaignStage === idx;
                  return (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => setActiveCampaignStage(idx)}
                      className={`text-left text-[8.5px] font-mono tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'text-[#E5B84B] font-semibold scale-105'
                          : 'text-neutral-500 hover:text-neutral-300'
                      }`}
                    >
                      {stage}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative w-full max-w-[540px] h-[330px] sm:h-[360px]">
              <div className="relative w-[82%] sm:w-[76%] aspect-[16/10] rounded-lg overflow-hidden border border-white/15 hover:border-[#E5B84B]/50 bg-neutral-950 shadow-[0_25px_60px_rgba(0,0,0,0.9)] transition-all duration-500 hover:-translate-y-1.5 group">
                <img
                  src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80"
                  alt="Variant A Leading Campaign Visual"
                  className="w-full h-full object-cover brightness-90 group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-[3px] bg-[#E5B84B] text-[#0A0907] text-[8px] font-mono font-semibold tracking-[0.2em] uppercase shadow-md group-hover:scale-105 transition-transform duration-300">
                  VARIANT A · LEADING
                </div>
              </div>

              <div className="absolute bottom-0 right-0 w-[56%] sm:w-[50%] aspect-[4/3] rounded-lg overflow-hidden border border-white/20 hover:border-white/40 bg-neutral-950 shadow-[0_30px_70px_rgba(0,0,0,0.95)] transition-all duration-500 hover:-translate-y-2 group">
                <img
                  src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80"
                  alt="Variant C Product Campaign Visual"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />

                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-[3px] bg-black/75 backdrop-blur-md border border-white/15 text-neutral-200 text-[8px] font-mono tracking-[0.2em] uppercase group-hover:border-[#E5B84B]/50 transition-colors duration-300">
                  VARIANT C
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-5 inset-x-0 z-20 max-w-[1440px] mx-auto px-8 md:px-16 flex items-end justify-between pointer-events-none">
          <div className="w-24 hidden sm:block" />

          <div className="hidden sm:flex items-center gap-3 text-[8.5px] font-mono tracking-[0.28em] text-neutral-600 uppercase">
            <span>CAPTURED SIGNAL</span>
            <span>·</span>
            <span>LOCKED</span>
            <span>·</span>
            <span>CONTEXT: EVERGREEN</span>
            <span>·</span>
            <span>REVEALS</span>
          </div>

          <div className="border-l border-white/25 pl-3 text-[9px] font-mono tracking-[0.24em] uppercase leading-relaxed ml-auto sm:ml-0">
            <div className="text-neutral-300">03 / 06</div>
            <div className="text-neutral-400">SERVICE WORLDS</div>
            <div className="text-neutral-600">JUPITER · ORBIT 3</div>
          </div>
        </div>
      </section>

      {/* SECTION 04: VENUS — VISUAL IDENTITY SYSTEMS */}
      <section className="relative w-full min-h-screen bg-[#040406] text-white overflow-hidden flex items-center py-24 select-none">
        <div
          className="absolute inset-0 opacity-45 pointer-events-none motion-safe:animate-pulse"
          style={{
            animationDuration: '8.5s',
            backgroundImage: `
              radial-gradient(1px 1px at 50px 80px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 180px 210px, rgba(255,255,255,0.75), rgba(0,0,0,0)),
              radial-gradient(1.5px 1.5px at 340px 110px, rgba(255,255,255,0.85), rgba(0,0,0,0)),
              radial-gradient(1px 1px at 460px 290px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 610px 160px, rgba(255,255,255,0.6), rgba(0,0,0,0))
            `,
            backgroundSize: '640px 340px',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[3%] top-[8%] text-[260px] md:text-[350px] font-bold leading-none tracking-tighter text-transparent select-none opacity-25"
          style={{
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.08)',
          }}
        >
          04
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[22%] top-[36%] w-[940px] h-[300px] rounded-full border border-white/[0.07] rotate-[14deg] z-10"
        />

        <div className="pointer-events-none absolute -left-36 sm:-left-28 lg:-left-16 top-[6%] w-[460px] h-[460px] sm:w-[580px] sm:h-[580px] lg:w-[660px] lg:h-[660px] rounded-full">
          <div
            className="w-full h-full rounded-full relative overflow-hidden"
            style={{
              background:
                'radial-gradient(circle at 70% 34%, #fef3c7 0%, #e5be73 30%, #9c7432 62%, #2b1d09 90%, #050402 100%)',
              boxShadow:
                'inset 75px -45px 130px rgba(0, 0, 0, 0.94), inset -16px 12px 42px rgba(254, 243, 199, 0.55), 16px -6px 65px rgba(229, 190, 115, 0.28)',
            }}
          >
            <div
              className="absolute inset-0 opacity-40 mix-blend-soft-light"
              style={{
                backgroundImage:
                  'radial-gradient(ellipse at 60% 30%, rgba(255, 255, 255, 0.6) 0%, transparent 45%), radial-gradient(ellipse at 45% 65%, rgba(180, 130, 50, 0.5) 0%, transparent 50%)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/35 to-transparent" />
          </div>
        </div>

        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative h-[440px] sm:h-[500px] flex items-center justify-center">
            <div className="relative w-[220px] sm:w-[255px] aspect-[3/4.2] rounded-xl overflow-hidden border border-white/20 hover:border-[#e5be73]/50 bg-neutral-950 shadow-[0_30px_70px_rgba(0,0,0,0.95)] transition-all duration-500 hover:-translate-y-2 group">
              <img
                src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=700&q=80"
                alt="Human and AI Creative Touch"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/65 via-transparent to-sky-400/15" />
            </div>

            <div className="absolute bottom-6 right-[6%] sm:right-[14%] lg:right-[10%] w-[165px] sm:w-[180px] rounded-xl bg-[#0B0C0F]/95 border border-white/15 hover:border-[#E5B84B]/50 p-5 shadow-[0_25px_60px_rgba(0,0,0,0.95)] transition-all duration-500 hover:-translate-y-2 backdrop-blur-md group">
              <div className="text-4xl sm:text-[42px] font-normal tracking-tight text-white leading-none mb-3 group-hover:text-[#E5B84B] transition-colors duration-300">
                Aa
              </div>

              <div className="text-[8px] font-mono tracking-[0.22em] text-neutral-500 uppercase mb-4">
                PLUS JAKARTA SANS
              </div>

              <div className="flex items-center gap-2.5">
                <span className="w-3.5 h-3.5 rounded-full bg-[#F5F5F7] border border-white/20 hover:scale-125 transition-transform duration-300" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#E5B84B] hover:scale-125 transition-transform duration-300" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#D97742] hover:scale-125 transition-transform duration-300" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#60A5FA] hover:scale-125 transition-transform duration-300" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col lg:pl-8">
            <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.26em] uppercase mb-6 max-w-lg">
              <div className="flex items-center gap-2.5 text-[#C89F42]">
                <span>PLANET 04</span>
                <span className="text-neutral-600">·</span>
                <span>VENUS</span>
              </div>
              <span className="text-neutral-600">04 / PAYLOAD</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.02em] leading-[1.08] text-white mb-5">
              Visual Identity
              <br />
              Systems
            </h2>

            <p className="font-serif italic text-lg sm:text-[19px] leading-[1.45] text-[#C89F42] mb-6">
              More Than a Look.
              <br />A Language of Your Own.
            </p>

            <p className="text-[13.5px] sm:text-[14px] leading-[1.75] text-neutral-400 font-light max-w-md mb-10">
              We build distinctive identity systems, from AI-driven branding
              frameworks to custom design systems, so every touchpoint speaks
              the same visual language.
            </p>

            <ServiceAccordion
              items={VENUS_SERVICES}
              openIndex={venusOpenIndex}
              onToggle={toggleVenusItem}
              accentClass="text-[#C89F42]"
            />

            <div>
              <button
                type="button"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#6E5623] bg-[#0B0A08]/90 hover:border-[#C89F42] hover:bg-[#17130A] hover:scale-[1.03] active:scale-[0.98] hover:shadow-[0_0_24px_rgba(200,159,66,0.25)] transition-all duration-300 text-[10.5px] font-mono tracking-[0.24em] text-[#C89F42] uppercase cursor-pointer"
              >
                <span>EXPLORE SERVICE</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-5 inset-x-0 z-20 max-w-[1440px] mx-auto px-8 md:px-16 flex items-end justify-between pointer-events-none">
          <div className="border-l border-white/25 pl-3 text-[9px] font-mono tracking-[0.24em] uppercase leading-relaxed">
            <div className="text-neutral-300">04 / 06</div>
            <div className="text-neutral-400">SERVICE WORLDS</div>
            <div className="text-neutral-600">VENUS · ORBIT 4</div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[8.5px] font-mono tracking-[0.28em] text-neutral-600 uppercase">
            <span>SIZE = TYPE SCALE · 2D</span>
            <span>·</span>
            <span>5 CODE TOKENS</span>
          </div>

          <div className="w-24" />
        </div>
      </section>

      {/* SECTION 06: EARTH · NIGHT SIDE — DIGITAL MARKETING SERVICES */}
      <section className="relative w-full min-h-screen bg-[#040406] text-white overflow-hidden flex items-center py-20 select-none">
        <div
          className="absolute inset-0 opacity-45 pointer-events-none motion-safe:animate-pulse"
          style={{
            animationDuration: '7s',
            backgroundImage: `
              radial-gradient(1px 1px at 45px 75px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 170px 205px, rgba(255,255,255,0.75), rgba(0,0,0,0)),
              radial-gradient(1.5px 1.5px at 320px 100px, rgba(255,255,255,0.85), rgba(0,0,0,0)),
              radial-gradient(1px 1px at 480px 270px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 620px 150px, rgba(255,255,255,0.6), rgba(0,0,0,0))
            `,
            backgroundSize: '640px 340px',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[3%] top-[6%] text-[260px] md:text-[350px] font-bold leading-none tracking-tighter text-transparent select-none opacity-25"
          style={{
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.08)',
          }}
        >
          06
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[18%] top-[2%] w-[820px] h-[820px] rounded-full border border-white/[0.06]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[22%] top-[-4%] w-[960px] h-[960px] rounded-full border border-white/[0.04]"
        />

        <div className="pointer-events-none absolute -left-32 sm:-left-20 lg:-left-10 top-[6%] w-[480px] h-[480px] sm:w-[600px] sm:h-[600px] lg:w-[680px] lg:h-[680px] rounded-full">
          <div
            className="w-full h-full rounded-full relative overflow-hidden"
            style={{
              background:
                'radial-gradient(circle at 78% 45%, #dbeafe 0%, #60a5fa 14%, #1e40af 36%, #0b162c 64%, #03050a 92%)',
              boxShadow:
                'inset 95px -30px 140px rgba(0, 0, 0, 0.96), inset -10px 6px 32px rgba(191, 219, 254, 0.75), 18px 0px 65px rgba(96, 165, 250, 0.35)',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80"
              alt="Earth Night Side"
              className="w-full h-full object-cover opacity-85 mix-blend-lighten scale-110"
            />

            <div
              className="absolute inset-0 opacity-70 mix-blend-screen motion-safe:animate-pulse"
              style={{
                animationDuration: '5s',
                backgroundImage: `
                  radial-gradient(circle at 38% 34%, rgba(251, 191, 36, 0.55) 0%, transparent 18%),
                  radial-gradient(circle at 46% 42%, rgba(245, 158, 11, 0.45) 0%, transparent 22%),
                  radial-gradient(circle at 56% 58%, rgba(251, 191, 36, 0.4) 0%, transparent 16%)
                `,
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/45 to-transparent" />

            <div
              className="absolute inset-0 rounded-full"
              style={{
                boxShadow: 'inset -8px 0 24px rgba(147, 197, 253, 0.85)',
              }}
            />
          </div>

          <div className="absolute top-[51%] left-[63%] flex items-center justify-center">
            <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-white/60" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-white shadow-[0_0_16px_#ffffff]" />
          </div>
        </div>

        <div className="hidden lg:block pointer-events-none absolute inset-0 z-20">
          <div className="absolute top-[19%] left-[41.5%] flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7EA6F4] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7EA6F4] shadow-[0_0_10px_#7EA6F4]" />
            </span>
            <span className="text-[9px] font-mono tracking-[0.26em] text-neutral-300 uppercase">
              SEARCH
            </span>
          </div>

          <div className="absolute top-[34.5%] left-[49.5%] flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7EA6F4] opacity-75" style={{ animationDelay: '0.6s' }} />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7EA6F4] shadow-[0_0_10px_#7EA6F4]" />
            </span>
            <span className="text-[9px] font-mono tracking-[0.26em] text-neutral-300 uppercase">
              SOCIAL
            </span>
          </div>

          <div className="absolute top-[57%] left-[47.5%] flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7EA6F4] opacity-75" style={{ animationDelay: '1.2s' }} />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7EA6F4] shadow-[0_0_10px_#7EA6F4]" />
            </span>
            <span className="text-[9px] font-mono tracking-[0.26em] text-neutral-300 uppercase">
              PAID MEDIA
            </span>
          </div>
        </div>

        <div className="relative z-20 max-w-[1440px] w-full mx-auto px-8 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative min-h-[420px] sm:min-h-[520px] flex items-end justify-center lg:justify-end lg:pr-6">
            <div className="w-full max-w-[330px] rounded-xl bg-[#0A0B0E]/90 border border-white/15 hover:border-[#E5B84B]/40 p-5 shadow-[0_25px_60px_rgba(0,0,0,0.95)] transition-all duration-500 hover:-translate-y-2 backdrop-blur-md group">
              <div className="flex items-center justify-between text-[8.5px] font-mono tracking-[0.22em] text-neutral-400 uppercase mb-4">
                <span>SIGNAL GROWTH</span>
                <span className="text-neutral-600">·</span>
                <span>ILLUSTRATIVE</span>
              </div>

              <div className="relative w-full h-36">
                <svg
                  viewBox="0 0 280 120"
                  className="w-full h-full overflow-visible"
                >
                  <defs>
                    <linearGradient id="earthSignalGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E5B84B" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#E5B84B" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  <line x1="0" y1="25" x2="280" y2="25" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <line x1="0" y1="60" x2="280" y2="60" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                  <line x1="0" y1="95" x2="280" y2="95" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

                  <path
                    d="M 10 95 L 75 76 L 145 58 L 210 35 L 270 14 L 270 105 L 10 105 Z"
                    fill="url(#earthSignalGrad)"
                  />

                  <polyline
                    fill="none"
                    stroke="#E5B84B"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points="10,95 75,76 145,58 210,35 270,14"
                  />

                  {[
                    { cx: 10, cy: 95 },
                    { cx: 75, cy: 76 },
                    { cx: 145, cy: 58 },
                    { cx: 210, cy: 35 },
                    { cx: 270, cy: 14 },
                  ].map((pt, index) => (
                    <circle
                      key={index}
                      cx={pt.cx}
                      cy={pt.cy}
                      r="3"
                      fill="#E5B84B"
                      stroke="#0A0B0E"
                      strokeWidth="1.5"
                      className="transition-transform duration-300 group-hover:scale-125"
                    />
                  ))}
                </svg>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col lg:pl-8">
            <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.26em] uppercase mb-6 max-w-lg">
              <div className="flex items-center gap-2.5 text-[#8AB4F8]">
                <span>PLANET 06</span>
                <span className="text-neutral-600">·</span>
                <span>EARTH · NIGHT SIDE</span>
              </div>
              <span className="text-neutral-600">06 / NETWORK</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.02em] leading-[1.08] text-white mb-5">
              Digital Marketing
              <br />
              Services
            </h2>

            <p className="font-serif italic text-lg sm:text-[19px] leading-[1.45] text-[#C89F42] mb-6">
              Reach the Right Orbit.
              <br />
              Grow With Every Signal.
            </p>

            <p className="text-[13.5px] sm:text-[14px] leading-[1.75] text-neutral-400 font-light max-w-md mb-10">
              From search and paid media to social and performance marketing, we
              connect creative work to the channels where your audience already
              spends its time.
            </p>

            <ServiceAccordion
              items={EARTH_SERVICES}
              openIndex={earthOpenIndex}
              onToggle={toggleEarthItem}
              accentClass="text-[#C89F42]"
            />

            <div>
              <button
                type="button"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#3B5998]/70 bg-[#080B12]/90 hover:border-[#8AB4F8] hover:bg-[#0F172A] hover:scale-[1.03] active:scale-[0.98] hover:shadow-[0_0_24px_rgba(138,180,248,0.28)] transition-all duration-300 text-[10.5px] font-mono tracking-[0.24em] text-[#8AB4F8] uppercase cursor-pointer"
              >
                <span>EXPLORE SERVICE</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-5 inset-x-0 z-20 max-w-[1440px] mx-auto px-8 md:px-16 flex items-end justify-between pointer-events-none">
          <div className="border-l border-white/25 pl-3 text-[9px] font-mono tracking-[0.24em] uppercase leading-relaxed">
            <div className="text-neutral-300">06 / 06</div>
            <div className="text-neutral-400">SERVICE WORLDS</div>
            <div className="text-neutral-600">EARTH · NIGHT SIDE · ORBIT 6</div>
          </div>

          <div className="hidden sm:block text-[8.5px] font-mono tracking-[0.28em] text-neutral-600 uppercase">
            LAYERS DRIFT AT DIFFERENT SCROLL SPEEDS
          </div>

          <div className="w-24" />
        </div>
      </section>

      {/* SECTION 08: OUR CREATIVE PROCESS — FROM IMAGINATION TO LAUNCH */}
      <section className="relative w-full min-h-screen bg-[#040406] text-white overflow-hidden flex flex-col justify-between py-24 select-none">
        <div
          className="absolute inset-0 opacity-45 pointer-events-none motion-safe:animate-pulse"
          style={{
            animationDuration: '8s',
            backgroundImage: `
              radial-gradient(1px 1px at 45px 75px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 170px 205px, rgba(255,255,255,0.75), rgba(0,0,0,0)),
              radial-gradient(1.5px 1.5px at 320px 100px, rgba(255,255,255,0.85), rgba(0,0,0,0)),
              radial-gradient(1px 1px at 480px 270px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 620px 150px, rgba(255,255,255,0.6), rgba(0,0,0,0))
            `,
            backgroundSize: '640px 340px',
          }}
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-8 md:px-16 flex flex-col lg:flex-row lg:items-start justify-between gap-8">
          <div>
            <div className="text-[10px] font-mono tracking-[0.28em] text-[#C89F42] uppercase mb-5">
              08 / OUR CREATIVE PROCESS
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-[56px] font-normal tracking-[-0.02em] leading-[1.08] text-white">
              From Imagination
              <br />
              to Launch.
            </h2>
          </div>

          <div className="max-w-sm lg:pt-8">
            <p className="text-[13.5px] sm:text-[14px] leading-[1.7] text-neutral-400 font-light mb-4">
              Every project runs as a five-stage mission. You always know which
              stage we&apos;re in, what&apos;s next, and when we&apos;re ready
              for lift-off.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-[8.5px] font-mono tracking-[0.22em] text-neutral-600 uppercase">
              <span>DESKTOP</span>
              <span className="text-neutral-500">horizontal orbit</span>
              <span>/</span>
              <span>MOBILE</span>
              <span className="text-neutral-500">vertical scroll journey.</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-8 md:px-16 mt-16 lg:mt-20">
          <div className="relative w-full lg:h-[460px]">
            <svg
              viewBox="0 0 1200 420"
              fill="none"
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none overflow-visible"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="processGoldArc" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#9A782C" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#F3C969" stopOpacity="1" />
                  <stop offset="100%" stopColor="#E5B84B" stopOpacity="0.85" />
                </linearGradient>
              </defs>

              <path
                d="M 96 325 C 230 10, 970 10, 1104 325"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="1.25"
              />

              <path
                d="M 96 325 C 230 10, 970 10, 1104 325"
                stroke="url(#processGoldArc)"
                strokeWidth="1.75"
                strokeDasharray={arcTotalLength}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-700 ease-out"
              />
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:block gap-10">
              {PROCESS_STAGES.map((stage, idx) => {
                const isSelected = activeStage === idx;
                const isCompleted = idx < activeStage;

                return (
                  <div
                    key={stage.id}
                    onClick={() => setActiveStage(idx)}
                    onMouseEnter={() => setActiveStage(idx)}
                    className={`lg:absolute lg:-translate-x-1/2 lg:-translate-y-1/2 flex flex-col items-center text-center cursor-pointer group transition-transform duration-300 hover:-translate-y-1 ${stage.positionClass}`}
                  >
                    <div
                      className={`relative w-12 h-12 rounded-full flex items-center justify-center text-[11px] font-mono tracking-wider transition-all duration-300 mb-5 ${
                        isSelected
                          ? 'bg-[#F3C969] text-[#0A0907] font-semibold scale-110 shadow-[0_0_28px_rgba(243,201,105,0.55)]'
                          : isCompleted
                          ? 'bg-[#12100B] border border-[#C89F42] text-[#E5B84B]'
                          : 'bg-[#09090C] border border-white/20 text-neutral-300 group-hover:border-[#C89F42]/70 group-hover:text-white group-hover:scale-105'
                      }`}
                    >
                      {isSelected && (
                        <span className="absolute inset-0 rounded-full bg-[#F3C969]/40 animate-ping pointer-events-none" style={{ animationDuration: '2.2s' }} />
                      )}
                      <span className="relative z-10">{stage.id}</span>
                    </div>

                    <h3
                      className={`text-xl sm:text-[22px] font-normal tracking-[-0.01em] mb-2.5 transition-colors duration-300 ${
                        isSelected
                          ? 'text-white'
                          : 'text-neutral-200 group-hover:text-[#F3C969]'
                      }`}
                    >
                      {stage.title}
                    </h3>

                    <p className="text-[12px] leading-[1.6] text-neutral-400 font-light max-w-[200px]">
                      {stage.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09: OPEN A NEW FLIGHT PLAN (CTA BANNER) */}
      <section className="relative w-full min-h-[85vh] bg-[#040406] text-white overflow-hidden flex items-center justify-center py-28 px-6 select-none">
        <div
          className="absolute inset-0 opacity-50 pointer-events-none motion-safe:animate-pulse"
          style={{
            animationDuration: '7s',
            backgroundImage: `
              radial-gradient(1px 1px at 35px 55px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 140px 180px, rgba(255,255,255,0.8), rgba(0,0,0,0)),
              radial-gradient(1.5px 1.5px at 275px 95px, rgba(255,255,255,0.9), rgba(0,0,0,0)),
              radial-gradient(1px 1px at 420px 240px, #ffffff, rgba(0,0,0,0)),
              radial-gradient(1px 1px at 565px 130px, rgba(255,255,255,0.65), rgba(0,0,0,0))
            `,
            backgroundSize: '600px 300px',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <svg
            viewBox="0 0 1440 620"
            fill="none"
            className="w-[155%] sm:w-[130%] lg:w-full max-w-[1440px] h-auto overflow-visible"
          >
            <defs>
              <radialGradient id="flightPlanCoreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F5E5B8" stopOpacity="0.42" />
                <stop offset="32%" stopColor="#D4A843" stopOpacity="0.16" />
                <stop offset="70%" stopColor="#8A6619" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#040406" stopOpacity="0" />
              </radialGradient>
            </defs>

            <ellipse
              cx="720"
              cy="310"
              rx="420"
              ry="165"
              fill="url(#flightPlanCoreGlow)"
              className="motion-safe:animate-pulse"
              style={{ animationDuration: '5.5s' }}
            />

            {flightPlanOrbits.map((orbit, idx) => (
              <ellipse
                key={idx}
                cx="720"
                cy="310"
                rx={orbit.rx}
                ry={orbit.ry}
                stroke={orbit.stroke}
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
          <div className="text-[10px] font-mono tracking-[0.28em] text-[#C89F42] uppercase mb-6">
            OPEN A NEW FLIGHT PLAN
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.02em] leading-[1.15] text-white mb-2">
            Have a Vision?
          </h2>

          <p className="font-serif italic text-3xl sm:text-4xl md:text-[42px] leading-[1.2] text-[#E5B84B] mb-9">
            Let&apos;s Take It Beyond the Ordinary.
          </p>

          <button
            type="button"
            onClick={handleMissionClick}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#E5B84B] to-[#C99A2E] text-[#0A0907] font-semibold text-[11px] tracking-[0.22em] uppercase shadow-[0_0_35px_rgba(229,184,75,0.35)] hover:shadow-[0_0_50px_rgba(229,184,75,0.6)] hover:scale-105 active:scale-[0.98] transition-all duration-300 cursor-pointer mb-4"
          >
            <span>START YOUR MISSION</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </button>

          <span className="text-[10px] font-mono tracking-[0.14em] text-neutral-500">
            Takes you to Contact Us
          </span>
        </div>
      </section>
    </>
  );
};

export default Section;