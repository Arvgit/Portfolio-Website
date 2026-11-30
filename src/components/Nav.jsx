import React, { useState } from 'react';

const Nav = () => {
  const [activeLink, setActiveLink] = useState('SERVICES');
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = ['HOME', 'ABOUT', 'SERVICES', 'PORTFOLIO', 'BLOG', 'CONTACT'];

  const handleNavClick = (item) => {
    setActiveLink(item);
    setMenuOpen(false); // close mobile menu on selection
  };

  return (
    <header className="relative w-full bg-[#050505] text-white overflow-hidden border-b border-white/5 select-none">
      {/* Subtle Starfield Background */}
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 20px 30px, #ffffff, rgba(0,0,0,0)),
            radial-gradient(1px 1px at 80px 70px, rgba(255,255,255,0.8), rgba(0,0,0,0)),
            radial-gradient(1.5px 1.5px at 140px 20px, rgba(255,255,255,0.6), rgba(0,0,0,0)),
            radial-gradient(1px 1px at 220px 60px, #ffffff, rgba(0,0,0,0)),
            radial-gradient(1px 1px at 310px 35px, rgba(255,255,255,0.7), rgba(0,0,0,0))
          `,
          backgroundSize: '360px 90px',
        }}
      />

      {/* ── Main header row ── */}
      <div className="relative z-10 max-w-360 mx-auto px-6 md:px-12 h-24 flex items-center justify-between">

        {/* Left: Logo + Status */}
        <div className="flex items-center gap-8">
          {/* Logo */}
          <a href="#home" className="flex flex-col items-center group">
            <svg
              className="w-14 h-7 mb-1 drop-shadow-[0_2px_6px_rgba(212,175,55,0.25)]"
              viewBox="0 0 120 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="goldGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FBF0B2" />
                  <stop offset="35%" stopColor="#D4AF37" />
                  <stop offset="70%" stopColor="#8A6619" />
                  <stop offset="100%" stopColor="#F2D06B" />
                </linearGradient>
                <linearGradient id="goldGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F5D77F" />
                  <stop offset="50%" stopColor="#B88A28" />
                  <stop offset="100%" stopColor="#694B0E" />
                </linearGradient>
              </defs>
              <path
                d="M34 10C20.745 10 10 18.059 10 28C10 37.941 20.745 46 34 46C45.5 46 53.5 36.5 60 28C66.5 19.5 74.5 10 86 10C99.255 10 110 18.059 110 28C110 37.941 99.255 46 86 46C74.5 46 66.5 36.5 60 28C53.5 19.5 45.5 10 34 10Z"
                stroke="url(#goldGrad1)"
                strokeWidth="9.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M52 20L68 36"
                stroke="url(#goldGrad2)"
                strokeWidth="9.5"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-serif text-[13px] tracking-[0.14em] text-[#D4AF37] leading-none">
              CONTENAISSANCE
            </span>
            <span className="text-[5.5px] tracking-[0.22em] text-[#A88932] uppercase mt-1">
              R&amp;D GENAI STORYTELLING STUDIOS
            </span>
          </a>

          {/* System Status — hidden on xs */}
          <div className="hidden sm:flex items-center gap-2.5 pl-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]" />
            </span>
            <span className="text-[11px] font-mono tracking-[0.25em] text-neutral-400 uppercase">
              SYSTEM ONLINE
            </span>
          </div>
        </div>

        {/* Center: Desktop Nav links */}
        <nav className="hidden lg:flex items-center gap-9">
          {navItems.map((item) => {
            const isActive = activeLink === item;
            return (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`relative py-2 text-[12px] tracking-[0.24em] uppercase transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-neutral-400 hover:text-neutral-200 font-normal'
                }`}
              >
                {item}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-7 h-[1.5px] bg-[#C89F3C] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: CTA + Hamburger */}
        <div className="flex items-center gap-3">
          {/* Desktop CTA — hidden on mobile */}
          <button className="hidden lg:block px-7 py-3 rounded-full border border-[#6E5623] bg-[#0B0A08]/80 hover:border-[#D4AF37] hover:bg-[#17130A] transition-all duration-300 text-[11px] font-medium tracking-[0.22em] text-[#E5B84B] uppercase shadow-[inset_0_0_12px_rgba(212,175,55,0.06)] cursor-pointer">
            START A PROJECT
          </button>

          {/* Hamburger — visible only below lg */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="lg:hidden flex flex-col justify-center gap-[5px] w-10 h-10 border border-[#6E5623] rounded-md px-2.5 cursor-pointer bg-transparent"
          >
            <span
              className={`block h-[1.5px] bg-[#D4AF37] transition-all duration-300 origin-center ${
                menuOpen ? 'rotate-45 translate-y-[6.5px]' : ''
              }`}
            />
            <span
              className={`block h-[1.5px] bg-[#D4AF37] transition-all duration-300 ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block h-[1.5px] bg-[#D4AF37] transition-all duration-300 origin-center ${
                menuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* ── Mobile Dropdown Menu ── */}
      <div
        className={`lg:hidden relative z-10 overflow-hidden border-t border-white/5 transition-all duration-300 ease-in-out ${
          menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col px-6 md:px-12 py-3">
          {navItems.map((item) => {
            const isActive = activeLink === item;
            return (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`flex items-center justify-between py-4 text-[12px] tracking-[0.24em] uppercase border-b border-white/5 last:border-none transition-colors duration-150 cursor-pointer text-left ${
                  isActive
                    ? 'text-[#E5B84B] font-medium'
                    : 'text-neutral-400 hover:text-neutral-200 font-normal'
                }`}
              >
                {item}
                <span className={`text-[10px] transition-colors duration-150 ${isActive ? 'text-[#C89F3C]' : 'text-neutral-600'}`}>
                  →
                </span>
              </button>
            );
          })}

          {/* Mobile CTA */}
          <button className="mt-5 mb-3 w-full py-4 rounded-full border border-[#6E5623] bg-[#0B0A08]/80 hover:border-[#D4AF37] hover:bg-[#17130A] transition-all duration-300 text-[11px] font-medium tracking-[0.22em] text-[#E5B84B] uppercase cursor-pointer">
            START A PROJECT
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Nav;