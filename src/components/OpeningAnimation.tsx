import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props { onComplete: () => void; }

export default function OpeningAnimation({ onComplete }: Props) {
  const [phase, setPhase] = useState<'cover' | 'opening' | 'done'>('cover');

  const handleTap = () => {
    if (phase !== 'cover') return;
    setPhase('opening');
    setTimeout(() => { setPhase('done'); onComplete(); }, 1100);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ background: '#16120f' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
    >
      {/* ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div style={{ width: 520, height: 520, background: 'radial-gradient(circle, rgba(180,140,90,0.12) 0%, transparent 70%)', borderRadius: '50%' }} />
      </div>

      <AnimatePresence mode="wait">
        {phase === 'cover' && (
          <motion.div
            key="cover"
            initial={{ scale: 0.88, opacity: 0, rotateY: -8 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            exit={{ rotateY: -100, x: -120, opacity: 0, transition: { duration: 1, ease: [0.4, 0, 0.2, 1] } }}
            style={{ transformOrigin: 'left center', perspective: 1200 }}
            onClick={handleTap}
            className="relative cursor-pointer select-none"
          >
            {/* Book block */}
            <div
              className="relative flex flex-col items-center justify-between group"
              style={{
                width:  'min(88vw, 360px)',
                height: 'min(72vh, 520px)',
                background: 'linear-gradient(160deg, #4a1c1c 0%, #2e0d0d 60%, #1e0808 100%)',
                borderRadius: '3px 10px 10px 3px',
                borderLeft: '14px solid #120404',
                padding: 'clamp(24px, 6%, 44px)',
                boxShadow: '8px 0 0 #1a0707, 20px 10px 60px rgba(0,0,0,0.6), -4px 0 8px rgba(0,0,0,0.4)',
              }}
            >
              {/* Texture */}
              <div className="absolute inset-0 opacity-[0.08] pointer-events-none rounded-r-xl"
                   style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/leather.png')" }} />

              {/* Outer border */}
              <div className="absolute" style={{ inset: 14, border: '1px solid rgba(212,186,130,0.55)', borderRadius: 4, pointerEvents: 'none' }} />
              <div className="absolute" style={{ inset: 18, border: '1px solid rgba(212,186,130,0.25)', borderRadius: 3, pointerEvents: 'none' }} />

              {/* Top label */}
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, letterSpacing: '0.35em', color: 'rgba(212,186,130,0.7)', textTransform: 'uppercase', fontWeight: 700, marginTop: 12 }}>
                A Personal Story
              </p>

              {/* Title */}
              <div className="flex flex-col items-center text-center" style={{ gap: 20 }}>
                <h1 style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 'clamp(22px, 6vw, 34px)',
                  fontWeight: 700,
                  color: '#e8d5a8',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  lineHeight: 1.2,
                  textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                  wordBreak: 'break-word',
                  width: '100%',
                }}>
                  ASISH<br/>PATHIKAYALA
                </h1>

                <div style={{ width: 40, height: 1, background: 'rgba(212,186,130,0.4)' }} />

                <p style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontStyle: 'italic',
                  fontSize: 'clamp(13px, 3vw, 17px)',
                  color: 'rgba(212,186,130,0.75)',
                  letterSpacing: '0.06em',
                }}>
                  The Story of a CSE Graduate
                </p>
              </div>

              {/* Tap to open */}
              <div className="flex flex-col items-center gap-2" style={{ marginBottom: 12 }}>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 9, letterSpacing: '0.35em', color: 'rgba(212,186,130,0.5)', textTransform: 'uppercase', fontWeight: 700 }}>
                  Tap to Open
                </p>
                <motion.div
                  style={{ width: 1, height: 28, background: 'linear-gradient(to bottom, rgba(212,186,130,0.5), transparent)', borderRadius: 1 }}
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
            </div>

            {/* Book pages stack on right edge */}
            <div className="absolute top-1 bottom-1" style={{ right: -5, width: 6, background: 'linear-gradient(90deg, #ede0c8, #f8f2e6, #ede0c8)', borderRadius: '0 3px 3px 0', opacity: 0.8 }} />
          </motion.div>
        )}

        {phase === 'opening' && (
          <motion.div
            key="blank-page"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="fixed inset-0"
            style={{ background: '#f4ecd8' }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
