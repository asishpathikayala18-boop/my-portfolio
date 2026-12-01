import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';

import HeroPage          from './pages/HeroPage';
import BeginningPage     from './pages/BeginningPage';
import WhatILearnedPage  from './pages/WhatILearnedPage';
import WhatIBuiltPage    from './pages/WhatIBuiltPage';
import BehindTheWorkPage from './pages/BehindTheWorkPage';
import AshKaraPage       from './pages/AshKaraPage';
import WhatsNextPage     from './pages/WhatsNextPage';
import ContactPage       from './pages/ContactPage';
import ChapterIndexPage  from './pages/ChapterIndexPage';

// ─── Chapter registry ──────────────────────────────────────────────────────────
export const CHAPTERS = [
  { id: 'hero',    number: null, title: 'Introduction',     subtitle: 'Asish Pathikayala',        component: HeroPage },
  { id: 'index',   number: null, title: 'Chapters',         subtitle: 'Table of Contents',        component: ChapterIndexPage },
  { id: 'begin',   number: '01', title: 'My Beginning',     subtitle: 'Education & Journey',      component: BeginningPage },
  { id: 'learned', number: '02', title: 'What I Learned',   subtitle: 'Skills & Certifications',  component: WhatILearnedPage },
  { id: 'built',   number: '03', title: 'What I Built',     subtitle: 'Projects',                 component: WhatIBuiltPage },
  { id: 'behind',  number: '04', title: 'Behind the Work',  subtitle: 'Case Studies',             component: BehindTheWorkPage },
  { id: 'ashkara', number: '05', title: 'AshKara',          subtitle: 'Ideas & Vision',           component: AshKaraPage },
  { id: 'next',    number: '06', title: "What's Next",      subtitle: 'Future & Goals',           component: WhatsNextPage },
  { id: 'contact', number: '07', title: "Let's Connect",    subtitle: 'Contact',                  component: ContactPage },
] as const;

// ─── Animation variants ───────────────────────────────────────────────────────
const pageVariants = {
  enter:  (d: number) => ({ y: d > 0 ? 50 : -50, opacity: 0 }),
  center:              ({  y: 0,                   opacity: 1 }),
  exit:   (d: number) => ({ y: d < 0 ? 50 : -50, opacity: 0 }),
};

const TRANSITION = { duration: 0.55, ease: [0.4, 0, 0.2, 1] as const };
const LOCK_MS    = 750;   // debounce for wheel / key events
const HEADER_H   = 64;
const FOOTER_H   = 56;

// ─── Component ────────────────────────────────────────────────────────────────
export default function MainLayout() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction,    setDirection]    = useState(1);
  const [isNavOpen,    setIsNavOpen]    = useState(false);

  const isLocked             = useRef(false);
  const scrollRef            = useRef<HTMLDivElement>(null);
  const lastInternalScrollAt = useRef(0);
  const lastWheelAt          = useRef(0);
  const gestureStartedInside = useRef(false);

  // ── Navigation ──────────────────────────────────────────────────────────────
  const goToChapter = useCallback((index: number) => {
    if (index < 0 || index >= CHAPTERS.length) return;
    if (index === currentIndex) { setIsNavOpen(false); return; }

    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    setIsNavOpen(false);

    isLocked.current = true;
    lastInternalScrollAt.current = 0;
    gestureStartedInside.current = false;
    setTimeout(() => { isLocked.current = false; }, LOCK_MS);

    // reset internal scroll after transition
    setTimeout(() => { if (scrollRef.current) scrollRef.current.scrollTop = 0; }, 80);
  }, [currentIndex]);

  // ── Wheel snap ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (isLocked.current || isNavOpen) return;
      if (document.querySelector('[data-portfolio-modal="true"]')) return;
      if (Math.abs(e.deltaY) < 15) return; // ignore tiny trackpad drift

      const now = Date.now();
      const isSameWheelStream = now - lastWheelAt.current < 400;
      lastWheelAt.current = now;
      if (!isSameWheelStream) {
        gestureStartedInside.current = false;
      }

      // Let content scroll internally first; pause at edges before snapping
      const el = scrollRef.current;
      if (el) {
        const canScroll = el.scrollHeight > el.clientHeight + 2;
        const atBottom  = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
        const atTop     = el.scrollTop <= 2;

        if (canScroll) {
          if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
            lastInternalScrollAt.current = now;
            gestureStartedInside.current = true;
            return;
          }

          // Ignore momentum tail / immediate overscroll right after reaching top or bottom
          if (gestureStartedInside.current || now - lastInternalScrollAt.current < 750) {
            return;
          }
        }
      }

      e.preventDefault();
      goToChapter(currentIndex + (e.deltaY > 0 ? 1 : -1));
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [currentIndex, goToChapter, isNavOpen]);

  // ── Keyboard ────────────────────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (document.querySelector('[data-portfolio-modal="true"]')) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const map: Record<string, () => void> = {
        ArrowDown:  () => goToChapter(currentIndex + 1),
        ArrowUp:    () => goToChapter(currentIndex - 1),
        PageDown:   () => goToChapter(currentIndex + 1),
        PageUp:     () => goToChapter(currentIndex - 1),
        Home:       () => goToChapter(0),
        End:        () => goToChapter(CHAPTERS.length - 1),
        Escape:     () => setIsNavOpen(false),
      };

      if (map[e.key]) { e.preventDefault(); map[e.key](); }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentIndex, goToChapter]);

  const chapter = CHAPTERS[currentIndex];
  const CurrentComponent = chapter.component as React.ComponentType<{ goToChapter?: (i: number) => void }>;
  const NUMBERED = CHAPTERS.filter(c => c.number !== null).length; // 7

  return (
    /* fixed viewport shell — no scrolling at body level */
    <div className="fixed inset-0 bg-[#f4ecd8] text-charcoal" style={{ fontFamily: 'Inter, sans-serif' }}>

      {/* ══ HEADER ════════════════════════════════════════════════════════════ */}
      <header
        className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 border-b border-[#c5a882]/25 bg-[#f4ecd8]/95 backdrop-blur-sm"
        style={{ height: HEADER_H }}
      >
        {/* Left: wordmark — click to go home */}
        <button
          onClick={() => goToChapter(0)}
          className="flex items-center gap-2.5 hover:opacity-70 transition-opacity"
          title="Back to Introduction"
        >
          <BookOpen size={18} className="text-burgundy" strokeWidth={1.5} />
          <span className="font-serif text-burgundy font-semibold text-base hidden sm:block tracking-wide">
            Asish Pathikayala
          </span>
        </button>

        {/* Centre: chapter indicator */}
        <div className="absolute left-1/2 -translate-x-1/2 text-center hidden md:flex flex-col items-center leading-none">
          {chapter.number && (
            <span className="font-sans text-[10px] tracking-[0.35em] uppercase text-[#8c7a5f]/60 mb-0.5">
              {chapter.number} / {String(NUMBERED).padStart(2, '0')}
            </span>
          )}
          <span className="font-serif text-[13px] text-[#5c4033]/70 font-medium tracking-wide">
            {chapter.title}
          </span>
        </div>

        {/* Right: contents button */}
        <button
          onClick={() => setIsNavOpen(v => !v)}
          className="flex items-center gap-1.5 font-sans text-[10px] tracking-[0.3em] uppercase font-bold text-[#5c4033]/60 hover:text-burgundy transition-colors"
        >
          {isNavOpen ? <X size={16} /> : <Menu size={16} />}
          <span className="hidden sm:block">Contents</span>
        </button>
      </header>

      {/* ══ CONTENTS OVERLAY ══════════════════════════════════════════════════ */}
      <AnimatePresence>
        {isNavOpen && (
          <motion.div
            key="contents-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex items-center"
            style={{ background: 'rgba(244,236,216,0.97)', backdropFilter: 'blur(6px)', paddingTop: HEADER_H }}
          >
            <div className="w-full max-w-xl mx-auto px-8 md:px-14 py-10 overflow-y-auto" style={{ maxHeight: `calc(100vh - ${HEADER_H}px)` }}>
              <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#8c7a5f]/50 font-bold mb-10">
                Table of Contents
              </p>

              <nav className="flex flex-col">
                {CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    onClick={() => goToChapter(idx)}
                    className={`group flex items-start gap-6 py-5 border-b text-left transition-all ${
                      idx === currentIndex
                        ? 'border-burgundy/40'
                        : 'border-[#c5a882]/20 hover:border-[#c5a882]/40'
                    }`}
                  >
                    <span className={`font-mono text-xs mt-1 shrink-0 w-6 ${idx === currentIndex ? 'text-burgundy' : 'text-[#8c7a5f]/40'}`}>
                      {ch.number ?? '—'}
                    </span>
                    <div className="flex flex-col">
                      <span className={`font-serif text-xl md:text-2xl transition-colors leading-snug ${
                        idx === currentIndex ? 'text-burgundy' : 'text-charcoal group-hover:text-burgundy'
                      }`}>
                        {ch.title}
                      </span>
                      <span className="font-sans text-[11px] text-[#8c7a5f]/50 tracking-wide mt-1">
                        {ch.subtitle}
                      </span>
                    </div>
                    {idx === currentIndex && (
                      <span className="ml-auto mt-2 w-1.5 h-1.5 rounded-full bg-burgundy shrink-0" />
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══ CHAPTER AREA ══════════════════════════════════════════════════════ */}
      <div
        className="absolute left-0 right-0 overflow-hidden"
        style={{ top: HEADER_H, bottom: FOOTER_H }}
      >
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={TRANSITION}
            className="absolute inset-0 flex flex-col"
          >
            {/* Chapter label strip (numbered chapters only) */}
            {chapter.number && (
              <div className="shrink-0 px-6 md:px-12 py-3 border-b border-[#c5a882]/15 flex items-baseline gap-3 bg-[#f4ecd8]">
                <span className="font-mono text-[10px] tracking-[0.3em] text-[#8c7a5f]/40">{chapter.number}</span>
                <span className="font-sans text-[11px] tracking-[0.25em] uppercase text-[#5c4033]/50 font-semibold">{chapter.title}</span>
                <span className="font-sans text-[10px] text-[#8c7a5f]/35">— {chapter.subtitle}</span>
              </div>
            )}

            {/* Scrollable content */}
            <div
              ref={scrollRef}
              onScroll={() => {
                if (!isLocked.current) lastInternalScrollAt.current = Date.now();
              }}
              className="flex-1 overflow-y-auto overflow-x-hidden"
            >
              <div className="max-w-5xl mx-auto px-6 md:px-12 py-8 pb-12">
                <CurrentComponent goToChapter={goToChapter} />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ══ FOOTER ════════════════════════════════════════════════════════════ */}
      <footer
        className="absolute bottom-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 border-t border-[#c5a882]/25 bg-[#f4ecd8]/95 backdrop-blur-sm"
        style={{ height: FOOTER_H }}
      >
        {/* Prev */}
        <button
          onClick={() => goToChapter(currentIndex - 1)}
          disabled={currentIndex === 0}
          className="flex items-center gap-1.5 font-sans text-[10px] tracking-[0.25em] uppercase font-bold text-[#5c4033]/50 hover:text-burgundy disabled:opacity-20 disabled:pointer-events-none transition-colors"
        >
          <ChevronLeft size={13} />
          <span className="hidden sm:block">{currentIndex > 0 ? CHAPTERS[currentIndex - 1].title : ''}</span>
        </button>

        {/* Dot track */}
        <div className="flex items-center gap-1.5">
          {CHAPTERS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToChapter(idx)}
              className={`rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'w-5 h-[5px] bg-burgundy'
                  : 'w-[5px] h-[5px] bg-[#c5a882]/40 hover:bg-[#c5a882]/70'
              }`}
            />
          ))}
        </div>

        {/* Next */}
        <button
          onClick={() => goToChapter(currentIndex + 1)}
          disabled={currentIndex === CHAPTERS.length - 1}
          className="flex items-center gap-1.5 font-sans text-[10px] tracking-[0.25em] uppercase font-bold text-[#5c4033]/50 hover:text-burgundy disabled:opacity-20 disabled:pointer-events-none transition-colors"
        >
          <span className="hidden sm:block">{currentIndex < CHAPTERS.length - 1 ? CHAPTERS[currentIndex + 1].title : ''}</span>
          <ChevronRight size={13} />
        </button>
      </footer>
    </div>
  );
}
