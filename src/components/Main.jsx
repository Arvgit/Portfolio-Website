import React, { useEffect, useRef, useState } from 'react';

const PLANETS = [
  {
    id: '01',
    label: 'AI BRAND FILMS',
    top: '54%',
    left: '65.5%',
    size: 28,
    gradient: 'radial-gradient(circle at 30% 30%, #f59e6c 0%, #c2410c 55%, #431407 100%)',
    shadow: '0 0 20px rgba(234, 88, 12, 0.35)',
  },
  {
    id: '04',
    label: 'VISUAL IDENTITY SYSTEMS',
    top: '45.5%',
    left: '59.2%',
    size: 32,
    gradient: 'radial-gradient(circle at 35% 30%, #fef08a 0%, #ca8a04 45%, #422006 90%)',
    shadow: '0 0 22px rgba(250, 204, 21, 0.25)',
  },
  {
    id: '02',
    label: 'DIGITAL-FIRST CONTENT',
    top: '41%',
    left: '81.5%',
    size: 38,
    gradient: 'radial-gradient(circle at 30% 25%, #60a5fa 0%, #1d4ed8 55%, #172554 100%)',
    shadow: '0 0 28px rgba(59, 130, 246, 0.45)',
  },
  {
    id: '05',
    label: 'AI CREATIVE SERVICES',
    top: '27.5%',
    left: '82.2%',
    size: 40,
    hasRing: true,
    gradient: 'radial-gradient(circle at 30% 25%, #fef9c3 0%, #d4af37 50%, #451a03 100%)',
    shadow: '0 0 25px rgba(234, 179, 8, 0.25)',
  },
  {
    id: '03',
    label: 'AI-POWERED CAMPAIGNS',
    top: '68%',
    left: '77.8%',
    size: 46,
    isGasGiant: true,
    gradient:
      'linear-gradient(165deg, #d6c7b2 0%, #a88b68 25%, #e7d8c5 45%, #785a3c 68%, #bfa382 85%, #3d2b1f 100%)',
    shadow: 'inset -10px -10px 20px rgba(0,0,0,0.85), 0 0 20px rgba(214, 199, 178, 0.15)',
  },
  {
    id: '06',
    label: 'DIGITAL MARKETING',
    top: '80.5%',
    left: '47.2%',
    size: 44,
    isEarth: true,
    gradient:
      'radial-gradient(circle at 32% 28%, #93c5fd 0%, #2563eb 35%, #1e3a8a 65%, #020617 95%)',
    shadow: 'inset -12px -8px 22px rgba(0,0,0,0.9), -2px -2px 16px rgba(96, 165, 250, 0.35)',
  },
];

const Main = () => {
  const canvasRef = useRef(null);
  const [activePlanet, setActivePlanet] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      drawScene();
    };

    const drawScene = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Background Starfield
      const starCount = 260;
      for (let i = 0; i < starCount; i++) {
        const x = ((Math.sin(i * 12.9898) * 43758.5453) % 1) * width;
        const y = ((Math.sin(i * 78.233) * 29471.1234) % 1) * height;
        const absX = Math.abs(x);
        const absY = Math.abs(y);
        const radius = i % 9 === 0 ? 1.3 : 0.7;
        const alpha = 0.25 + (i % 7) * 0.1;

        ctx.beginPath();
        ctx.arc(absX, absY, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      }

      // Galaxy Center & Perspective Settings
      const cx = width * 0.73;
      const cy = height * 0.54;
      const tilt = 0.44; // Flattened perspective
      const rotation = -0.34; // Tilted angle matching image

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);

      // 2. Concentric Orbital Rings
      const orbitRadii = [110, 175, 245, 325, 415, 515];
      orbitRadii.forEach((r, idx) => {
        ctx.beginPath();
        ctx.ellipse(0, 0, r, r * tilt, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.09 - idx * 0.01})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // 3. Spiral Galaxy Dust & Star Particles
      const arms = 2;
      const particles = 4200;
      for (let i = 0; i < particles; i++) {
        const distRatio = Math.pow(Math.random(), 0.75);
        const radius = distRatio * 460;
        const armOffset = (i % arms) * Math.PI;
        const spinAngle = distRatio * 5.2;
        const spread = (Math.random() - 0.5) * (0.45 + distRatio * 0.65);

        const angle = armOffset + spinAngle + spread;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius * tilt;

        // Color transitions from warm golden core to cool silver-blue outer arms
        const isWarm = distRatio < 0.45 || Math.random() > 0.55;
        const color = isWarm
          ? `rgba(246, 205, 130, ${0.15 + (1 - distRatio) * 0.55})`
          : `rgba(186, 204, 235, ${0.12 + (1 - distRatio) * 0.4})`;

        const size = Math.random() * (distRatio < 0.3 ? 1.8 : 1.3);
        ctx.fillStyle = color;
        ctx.fillRect(px, py, size, size);
      }

      // 4. Glowing Galactic Core
      const coreGlow = ctx.createRadialGradient(0, 0, 2, 0, 0, 130);
      coreGlow.addColorStop(0, 'rgba(255, 250, 230, 0.95)');
      coreGlow.addColorStop(0.2, 'rgba(251, 191, 36, 0.55)');
      coreGlow.addColorStop(0.55, 'rgba(180, 120, 40, 0.15)');
      coreGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.save();
      ctx.scale(1, tilt * 1.15);
      ctx.beginPath();
      ctx.arc(0, 0, 130, 0, Math.PI * 2);
      ctx.fillStyle = coreGlow;
      ctx.fill();
      ctx.restore();

      ctx.restore();
    };

    drawScene();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-[#040406] text-white overflow-hidden flex items-center select-none">
      {/* Procedural Galaxy & Orbit Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Ambient Vignette */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#040406] via-[#040406]/65 to-transparent pointer-events-none" />

      {/* Left Column Content */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-8 md:px-16 py-20">
        <div className="max-w-xl">
          {/* Eyebrow Breadcrumb */}
          <div className="flex items-center gap-2.5 text-[11px] font-mono tracking-[0.28em] text-[#C89F42] uppercase mb-7">
            <span>SERVICES</span>
            <span className="text-neutral-600">·</span>
            <span>CHAPTER 02</span>
            <span className="text-neutral-600">·</span>
            <span>THE GALAXY</span>
          </div>

          {/* Main Display Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-[68px] font-normal tracking-[-0.02em] leading-[1.06] text-[#F5F5F7] mb-7">
            A Universe of
            <br />
            Creative
            <br />
            Possibilities.
          </h1>

          {/* Subtitle */}
          <p className="text-[15px] md:text-[16px] leading-[1.7] text-neutral-400 font-light max-w-md mb-10">
            From AI-powered films to immersive brand experiences, discover the
            creative worlds we bring to life.
          </p>

          {/* Gold Pill CTA Button */}
          <button className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#E5B84B] to-[#C99A2E] text-[#0A0907] font-semibold text-[11px] tracking-[0.22em] uppercase shadow-[0_0_30px_rgba(229,184,75,0.28)] hover:shadow-[0_0_40px_rgba(229,184,75,0.48)] hover:brightness-105 transition-all duration-300 cursor-pointer">
            <span>EXPLORE THE SIX WORLDS</span>
            <span className="text-xs transition-transform duration-300 group-hover:translate-y-0.5">
              ↓
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Planets & Labels Overlay (Desktop) */}
      <div className="hidden lg:block absolute inset-0 z-10 pointer-events-none">
        {PLANETS.map((planet) => {
          const isHovered = activePlanet === planet.id;
          return (
            <div
              key={planet.id}
              style={{ top: planet.top, left: planet.left }}
              onMouseEnter={() => setActivePlanet(planet.id)}
              onMouseLeave={() => setActivePlanet(null)}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center pointer-events-auto cursor-pointer group"
            >
              {/* Planet Sphere */}
              <div className="relative flex items-center justify-center">
                {/* Saturn-style Ring for Planet 05 */}
                {planet.hasRing && (
                  <div
                    className="absolute w-[78px] h-[22px] rounded-full border-[3px] border-[#d6c299]/60 pointer-events-none"
                    style={{
                      transform: 'rotate(24deg)',
                      boxShadow: 'inset 0 0 6px rgba(0,0,0,0.6)',
                    }}
                  />
                )}

                <div
                  style={{
                    width: `${planet.size}px`,
                    height: `${planet.size}px`,
                    background: planet.gradient,
                    boxShadow: planet.shadow,
                  }}
                  className={`rounded-full relative overflow-hidden transition-transform duration-500 ${
                    isHovered ? 'scale-125' : 'scale-100'
                  }`}
                >
                  {/* Earth cloud/continent texture overlay */}
                  {planet.isEarth && (
                    <div
                      className="absolute inset-0 opacity-75 mix-blend-screen"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 25% 35%, rgba(255,255,255,0.85) 0%, transparent 35%), radial-gradient(circle at 45% 65%, rgba(74,222,128,0.45) 0%, transparent 40%)',
                      }}
                    />
                  )}
                  {/* Shadow terminator */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-transparent to-black/80" />
                </div>
              </div>

              {/* Connector Line + Label */}
              <div className="flex items-center ml-2.5">
                <span
                  className={`h-[1px] transition-all duration-300 mr-2.5 ${
                    isHovered ? 'w-7 bg-[#E5B84B]' : 'w-4 bg-white/30'
                  }`}
                />
                <span
                  className={`text-[9.5px] font-mono tracking-[0.22em] uppercase whitespace-nowrap transition-colors duration-300 ${
                    isHovered ? 'text-[#E5B84B]' : 'text-neutral-300/85'
                  }`}
                >
                  <span className="text-neutral-500 mr-1.5">{planet.id}</span>
                  {planet.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Main;