import React, { useEffect, useRef, useState, useCallback } from 'react';
import { portfolioData } from '../data/portfolioData';

/* ─── Frame sequence config ─── */
const TOTAL_FRAMES = 120;
const frameUrl = (n) =>
  `/images/herosection/ezgif-frame-${String(n).padStart(3, '0')}.png`;

/* ─── Text features shown at different scroll positions ─── */
const FEATURES = [
  {
    range: [0, 0.18],
    label: 'Hello, world.',
    sub: 'Scroll to discover',
    position: 'bottom-left',
    accent: '#a78bfa',
  },
  {
    range: [0.18, 0.38],
    label: portfolioData.name,
    sub: "That's me.",
    position: 'top-right',
    accent: '#ec4899',
  },
  {
    range: [0.38, 0.56],
    label: 'Frontend Developer',
    sub: 'Crafting interfaces that breathe.',
    position: 'bottom-right',
    accent: '#8b5cf6',
  },
  {
    range: [0.56, 0.75],
    label: 'Tech Enthusiast',
    sub: 'React · Tailwind · Framer Motion',
    position: 'top-left',
    accent: '#f59e0b',
  },
  {
    range: [0.75, 1.0],
    label: 'Let\'s build something.',
    sub: '↓ Keep scrolling',
    position: 'center',
    accent: '#a78bfa',
  },
];

/* ─── Position helper ─── */
const positionClasses = {
  'bottom-left': 'bottom-16 left-8 md:bottom-20 md:left-16 text-left',
  'top-right': 'top-24 right-8 md:top-28 md:right-16 text-right',
  'bottom-right': 'bottom-16 right-8 md:bottom-20 md:right-16 text-right',
  'top-left': 'top-24 left-8 md:top-28 md:left-16 text-left',
  'center': 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center',
};

export default function Hero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const frameIndexRef = useRef(0);
  const rafRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  /* ─── Pre-load all frames ─── */
  useEffect(() => {
    let loadedCount = 0;
    imagesRef.current = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = frameUrl(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) setLoaded(true);
      };
      imagesRef.current[i - 1] = img;
    }
  }, []);

  /* ─── Draw the current frame to canvas ─── */
  const drawFrame = useCallback((index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    const { width, height } = canvas;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
    if (imgRatio > canvasRatio) {
      sw = img.naturalHeight * canvasRatio;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / canvasRatio;
      sy = (img.naturalHeight - sh) / 2;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
  }, []);

  /* ─── Resize canvas to fill viewport ─── */
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(frameIndexRef.current);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [drawFrame]);

  /* ─── Scroll → frame index ─── */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const sectionH = section.offsetHeight;
      const scrolled = -rect.top;
      const scrollable = sectionH - window.innerHeight;
      const p = Math.min(Math.max(scrolled / scrollable, 0), 1);

      setProgress(p);

      // Which feature text to show
      const fi = FEATURES.findIndex((f) => p >= f.range[0] && p < f.range[1]);
      setActiveFeature(fi === -1 ? FEATURES.length - 1 : fi);

      // Map progress → frame
      const targetFrame = Math.round(p * (TOTAL_FRAMES - 1));
      if (targetFrame !== frameIndexRef.current) {
        frameIndexRef.current = targetFrame;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(targetFrame));
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [loaded, drawFrame]);

  /* ─── Draw first frame once loaded ─── */
  useEffect(() => {
    if (loaded) drawFrame(0);
  }, [loaded, drawFrame]);

  const feature = FEATURES[activeFeature] ?? FEATURES[0];

  return (
    /*
      The section is tall (100vh × 6) so scrolling through it
      drives the canvas. `sticky top-0` pins the canvas viewport.
    */
    <section
      id="home"
      ref={sectionRef}
      style={{ height: `${100 * 6}vh` }}
      className="relative"
    >
      {/* ── Sticky canvas wrapper ── */}
      <div className="sticky top-0 w-full h-screen overflow-hidden">

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark overlay gradient — fades to exact bg color at bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#06060e]/30 via-transparent to-[#06060e] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06060e]/20 via-transparent to-[#06060e]/20 pointer-events-none" />
        {/* Extra bottom fade for seamless blend */}
        <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#06060e] via-[#06060e]/80 to-transparent pointer-events-none z-[5]" />

        {/* Loading screen */}
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#06060e] z-20">
            <div className="relative w-20 h-20 mb-6">
              <div className="absolute inset-0 rounded-full border-4 border-[#8b5cf6]/20" />
              <div
                className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#8b5cf6] animate-spin"
              />
            </div>
            <p className="text-[#a78bfa] font-mono text-sm tracking-widest uppercase animate-pulse">
              Loading…
            </p>
          </div>
        )}

        {/* ── Feature text overlays ── */}
        {FEATURES.map((feat, i) => {
          const visible = i === activeFeature;
          return (
            <div
              key={i}
              className={`absolute z-10 transition-all duration-700 ease-in-out pointer-events-none
                ${positionClasses[feat.position]}
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
              `}
              style={{ maxWidth: '46vw' }}
            >
              <p
                className="text-xs md:text-sm font-mono uppercase tracking-[0.25em] mb-2"
                style={{ color: feat.accent }}
              >
                {feat.sub}
              </p>
              <h2
                className="text-3xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold leading-tight"
                style={{
                  color: '#fff',
                  textShadow: `0 2px 30px rgba(0,0,0,0.6), 0 0 80px ${feat.accent}33`,
                }}
              >
                {feat.label}
              </h2>
            </div>
          );
        })}

        {/* ── Social icons – always visible ── */}
        <div
          className="absolute bottom-6 right-6 z-10 flex flex-col gap-4"
          style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.8s 0.5s' }}
        >
          {portfolioData.socials.map((social, idx) => (
            <a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              title={social.name}
              className="w-10 h-10 rounded-full flex items-center justify-center
                         bg-white/10 backdrop-blur-sm border border-white/20
                         text-white hover:text-[#a78bfa] hover:border-[#8b5cf6]
                         transition-all duration-300 hover:-translate-y-0.5 text-lg"
            >
              <social.icon />
            </a>
          ))}
        </div>

        {/* ── Scroll progress bar ── */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/10 z-10">
          <div
            className="h-full transition-all duration-100"
            style={{
              width: `${progress * 100}%`,
              background: 'linear-gradient(90deg, #8b5cf6, #ec4899, #f59e0b)',
            }}
          />
        </div>

        {/* ── Frame counter (dev feel) ── */}
        <div className="absolute top-20 left-6 z-10">
          <span
            className="font-mono text-[10px] tracking-widest uppercase"
            style={{ color: 'rgba(255,255,255,0.35)' }}
          >
            {String(frameIndexRef.current + 1).padStart(3, '0')} / {TOTAL_FRAMES}
          </span>
        </div>

        {/* ── CTA buttons at end of scroll ── */}
        <div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex gap-4 flex-wrap justify-center
                     transition-all duration-700"
          style={{
            opacity: progress > 0.85 ? 1 : 0,
            transform: `translateX(-50%) translateY(${progress > 0.85 ? '0' : '20px'})`,
          }}
        >
          <a
            href="#work"
            className="px-7 py-3 rounded-full font-semibold text-sm backdrop-blur-sm
                       border border-[#8b5cf6] text-[#a78bfa] hover:bg-[#8b5cf6]/10
                       hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all duration-500"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-7 py-3 rounded-full font-semibold text-sm
                       bg-gradient-to-r from-[#8b5cf6] to-[#ec4899] text-white
                       hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] hover:scale-105 transition-all duration-500"
          >
            Contact Me
          </a>
        </div>

      </div>
    </section>
  );
}
