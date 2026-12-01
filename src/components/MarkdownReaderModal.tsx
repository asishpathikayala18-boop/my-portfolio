import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Markdown from 'react-markdown';
import { X, ExternalLink } from 'lucide-react';

interface MarkdownReaderModalProps {
  title: string;
  filePath: string | null;
  onClose: () => void;
}

/**
 * Editorial modal that fetches and renders a markdown README or case study file
 * from public/ so visitors can read it inline without leaving the portfolio.
 */
export default function MarkdownReaderModal({ title, filePath, onClose }: MarkdownReaderModalProps) {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!filePath) return;
    let cancelled = false;
    setLoading(true);
    setError(false);

    fetch(encodeURI(filePath))
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load document');
        return res.text();
      })
      .then((text) => {
        if (!cancelled) {
          setContent(text);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [filePath]);

  useEffect(() => {
    if (!filePath) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filePath, onClose]);

  if (!filePath) return null;

  return createPortal(
    <div
      data-portfolio-modal="true"
      className="fixed inset-0 z-[210] overflow-y-auto flex items-start justify-center p-4 sm:p-8"
      style={{ background: 'rgba(22,18,15,0.88)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-md overflow-hidden shadow-2xl my-4"
        style={{ background: '#f4ecd8', border: '1px solid rgba(197,168,130,0.45)', color: '#36454f' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sticky top-0 z-10 flex items-center justify-between px-6 py-4"
          style={{ background: '#efe4ca', borderBottom: '1px solid rgba(197,168,130,0.35)' }}
        >
          <div>
            <p style={{ fontFamily: 'Inter', fontSize: 9, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: '#8c7a5f' }}>
              Documentation
            </p>
            <h3 className="font-serif font-bold" style={{ fontSize: '1.2rem', color: '#800020' }}>
              {title}
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={encodeURI(filePath)}
              target="_blank"
              rel="noreferrer"
              title="Open raw markdown file"
              className="inline-flex items-center gap-1.5"
              style={{
                fontFamily: 'Inter',
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#5c4033',
                textDecoration: 'none',
                padding: '6px 10px',
                border: '1px solid rgba(140,122,95,0.35)',
                borderRadius: 2,
              }}
            >
              Raw <ExternalLink size={12} />
            </a>
            <button
              onClick={onClose}
              aria-label="Close document"
              style={{ background: 'none', border: 'none', color: '#3a2a22', cursor: 'pointer', padding: 4 }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="px-6 sm:px-10 py-8 font-sans leading-relaxed text-sm sm:text-[15px]">
          {loading && <p className="italic text-[#8c7a5f]">Loading document...</p>}
          {error && (
            <p className="text-[#800020]">
              Unable to preview inline.{' '}
              <a href={encodeURI(filePath)} target="_blank" rel="noreferrer" className="underline font-semibold">
                Open file directly ↗
              </a>
            </p>
          )}
          {!loading && !error && (
            <div className="md-reader">
              <Markdown
                components={{
                  h1: ({ children }) => <h1 className="font-serif font-bold text-2xl text-[#800020] mb-4 pb-2 border-b border-[#c5a882]/30">{children}</h1>,
                  h2: ({ children }) => <h2 className="font-serif font-bold text-xl text-[#800020] mt-6 mb-3">{children}</h2>,
                  h3: ({ children }) => <h3 className="font-serif font-semibold text-base text-[#3a2a22] mt-4 mb-2">{children}</h3>,
                  p: ({ children }) => <p className="mb-3 text-[#36454f]/85 leading-relaxed">{children}</p>,
                  ul: ({ children }) => <ul className="list-disc pl-5 mb-4 space-y-1.5 text-[#36454f]/85">{children}</ul>,
                  ol: ({ children }) => <ol className="list-decimal pl-5 mb-4 space-y-1.5 text-[#36454f]/85">{children}</ol>,
                  blockquote: ({ children }) => <blockquote className="border-l-2 border-[#800020]/50 pl-4 italic text-[#5c4033] my-3">{children}</blockquote>,
                  code: ({ children }) => <code className="px-1.5 py-0.5 rounded bg-[#e8ddd0] text-[#800020] text-xs font-mono">{children}</code>,
                  a: ({ href, children }) => <a href={href} target="_blank" rel="noreferrer" className="text-[#800020] underline font-medium">{children}</a>,
                  hr: () => <hr className="my-5 border-[#c5a882]/35" />,
                }}
              >
                {content}
              </Markdown>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
