import React from 'react';

const EXPLORE_LINKS = [
  { num: '01', label: 'Home', href: '#home' },
  { num: '02', label: 'Portfolio', href: '#portfolio' },
  { num: '03', label: 'Services', href: '#services' },
  { num: '04', label: 'Blog', href: '#blog' },
  { num: '05', label: 'Career', href: '#career' },
];

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: '#facebook',
    icon: (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: '#instagram',
    icon: (
      <svg
        className="w-3.5 h-3.5 stroke-current fill-none"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: '#linkedin',
    icon: (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92zM20.44 13.02c0-2.88-1.54-4.22-3.59-4.22-1.65 0-2.39.91-2.8 1.54V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.27-.66.87-1.35 1.89-1.35 1.33 0 1.87 1.02 1.87 2.51v5.84h3.38v-6.48z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: '#x',
    icon: (
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: '#youtube',
    icon: (
      <svg
        className="w-4 h-4 stroke-current fill-none"
        strokeWidth="1.7"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
        <polygon points="10,9 15.5,12 10,15" className="fill-current stroke-none" />
      </svg>
    ),
  },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#040406] text-white pt-20 pb-10 select-none">
      {/* Top Subtle Bordered Frame / Divider Accent */}
      <div className="max-w-[1440px] mx-auto px-8 md:px-16">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16">
          {/* Column 1: Brand Logo & Tagline */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <a href="#home" className="inline-flex flex-col items-center group mb-8">
                {/* Metallic Gold Infinity SVG */}
                <svg
                  className="w-12 h-6 mb-1 drop-shadow-[0_2px_6px_rgba(212,175,55,0.25)]"
                  viewBox="0 0 120 56"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="footerGoldGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FBF0B2" />
                      <stop offset="35%" stopColor="#D4AF37" />
                      <stop offset="70%" stopColor="#8A6619" />
                      <stop offset="100%" stopColor="#F2D06B" />
                    </linearGradient>
                    <linearGradient id="footerGoldGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#F5D77F" />
                      <stop offset="50%" stopColor="#B88A28" />
                      <stop offset="100%" stopColor="#694B0E" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M34 10C20.745 10 10 18.059 10 28C10 37.941 20.745 46 34 46C45.5 46 53.5 36.5 60 28C66.5 19.5 74.5 10 86 10C99.255 10 110 18.059 110 28C110 37.941 99.255 46 86 46C74.5 46 66.5 36.5 60 28C53.5 19.5 45.5 10 34 10Z"
                    stroke="url(#footerGoldGrad1)"
                    strokeWidth="9.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M52 20L68 36"
                    stroke="url(#footerGoldGrad2)"
                    strokeWidth="9.5"
                    strokeLinecap="round"
                  />
                </svg>

                <span className="font-serif text-[11.5px] tracking-[0.14em] text-[#D4AF37] leading-none">
                  CONTENAISSANCE
                </span>
                <span className="text-[5px] tracking-[0.22em] text-[#A88932] uppercase mt-1">
                  R&amp;D GENAI STORYTELLING STUDIOS
                </span>
              </a>

              <p className="text-xl sm:text-[22px] leading-[1.35] font-normal tracking-[-0.01em] text-white">
                Human stories.
                <br />
                <span className="text-[#E5B84B]">Uncharted possibilities.</span>
              </p>
            </div>
          </div>

          {/* Column 2: EXPLORE */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-8">
            <div className="text-[10px] font-mono tracking-[0.26em] text-[#C89F42] uppercase mb-5">
              EXPLORE
            </div>
            <ul className="space-y-3.5">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.num}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-4 text-[13px] text-neutral-400 hover:text-white transition-colors group"
                  >
                    <span className="text-[9.5px] font-mono tracking-[0.2em] text-[#A88432] group-hover:text-[#E5B84B] transition-colors">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: REACH */}
          <div className="lg:col-span-3 lg:pl-4">
            <div className="text-[10px] font-mono tracking-[0.26em] text-[#C89F42] uppercase mb-5">
              REACH
            </div>

            <div className="space-y-5">
              <div>
                <div className="text-[8.5px] font-mono tracking-[0.25em] text-neutral-500 uppercase mb-1.5">
                  EMAIL
                </div>
                <a
                  href="mailto:info@ritzmediaworld.com"
                  className="text-[13px] text-neutral-200 hover:text-[#E5B84B] transition-colors break-all"
                >
                  info@ritzmediaworld.com
                </a>
              </div>

              <div>
                <div className="text-[8.5px] font-mono tracking-[0.25em] text-neutral-500 uppercase mb-1.5">
                  CALL
                </div>
                <a
                  href="tel:+919220516777"
                  className="text-[13px] text-neutral-200 hover:text-[#E5B84B] transition-colors"
                >
                  +91-9220516777
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: FOLLOW US */}
          <div className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-8">
            <div className="text-[10px] font-mono tracking-[0.26em] text-[#C89F42] uppercase mb-5">
              FOLLOW US
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-8 h-8 rounded-full border border-white/15 bg-[#09090C] hover:border-[#D4AF37] hover:text-[#E5B84B] text-neutral-300 flex items-center justify-center transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Gold-Accented Horizontal Divider */}
        <div
          className="w-full h-[1px] mb-8"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(200,159,66,0.35) 50%, rgba(255,255,255,0.06) 100%)',
          }}
        />

        {/* Bottom Copyright & Legal Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="text-[9.5px] font-mono tracking-[0.24em] text-neutral-500 uppercase text-center sm:text-left">
            © 2026 CONTENAISSANCE. ALL RIGHTS RESERVED.
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-3 text-[11px] text-neutral-400">
            <a href="#privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span className="text-neutral-600">·</span>
            <a href="#cookies-policy" className="hover:text-white transition-colors">
              Cookies Policy
            </a>
          </div>

          {/* Back to Top Pill Button */}
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#6E5623] bg-[#0B0A08]/90 hover:border-[#D4AF37] hover:bg-[#17130A] transition-all duration-300 text-[9.5px] font-mono tracking-[0.22em] text-[#C89F42] uppercase cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;