import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export interface GalleryImage {
  src: string;
  label?: string;
}

interface GalleryModalProps {
  title: string;
  subtitle?: string;
  images: GalleryImage[];
  adminImages?: GalleryImage[];
  onClose: () => void;
}

/**
 * Full-screen editorial screenshot gallery modal supporting optional User/Admin tabs.
 */
export default function GalleryModal({ title, subtitle, images, adminImages = [], onClose }: GalleryModalProps) {
  const [tab, setTab] = useState<'primary' | 'admin'>('primary');

  useEffect(() => {
    setTab('primary');
  }, [title]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const activeList = tab === 'primary' ? images : adminImages;

  return createPortal(
    <div data-portfolio-modal="true" className="fixed inset-0 z-[200] overflow-y-auto" style={{ background: 'rgba(22,18,15,0.97)' }}>
      <div
        className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
        style={{ background: 'rgba(22,18,15,0.98)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
      >
        <div>
          <h3 className="font-serif text-white" style={{ fontSize: '1.3rem' }}>{title}</h3>
          {subtitle && (
            <p className="font-sans text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>
              {subtitle}
            </p>
          )}
        </div>
        <button
          onClick={onClose}
          aria-label="Close gallery"
          style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: 24, lineHeight: 1 }}
        >
          ✕
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {adminImages.length > 0 && (
          <div className="flex gap-2 mb-8">
            {(['primary', 'admin'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  fontFamily: 'Inter',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  padding: '8px 20px',
                  borderRadius: 2,
                  border: 'none',
                  cursor: 'pointer',
                  background: tab === t ? '#c4a976' : 'rgba(255,255,255,0.07)',
                  color: tab === t ? '#16120f' : 'rgba(255,255,255,0.4)',
                }}
              >
                {t === 'primary' ? 'User View' : 'Admin View'}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pb-12">
          {activeList.map((item, i) => (
            <div
              key={i}
              className="rounded overflow-hidden flex flex-col"
              style={{ border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.03)' }}
            >
              <img src={item.src} alt={item.label || `${title} screenshot ${i + 1}`} className="w-full h-auto object-cover" />
              {item.label && (
                <p
                  className="px-3.5 py-2.5 font-sans"
                  style={{ fontSize: 11, letterSpacing: '0.06em', color: 'rgba(244,236,216,0.75)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
                >
                  {item.label}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
