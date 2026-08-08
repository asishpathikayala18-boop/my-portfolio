import { useState } from 'react';

const projects = [
  {
    id: 'fis',
    title: 'Financial Intelligence System',
    tagline: 'AI-powered personal finance platform with real-time analytics, chatbot assistance, and loan management.',
    image: '/projects/Financial Intelligence System/screenshots/user credintials/user login dashboard.png',
    stack: ['React', 'Python', 'AI', 'Financial APIs'],
    liveUrl: 'https://financial-intelligence-system-with.onrender.com',
    caseStudy: '/projects/Financial Intelligence System/financial-intelligence-system-case-study.md',
    hasGallery: true,
    galleryUser: [
      '/projects/Financial Intelligence System/screenshots/user credintials/user login dashboard.png',
      '/projects/Financial Intelligence System/screenshots/user credintials/dashboard (2).png',
      '/projects/Financial Intelligence System/screenshots/user credintials/analytics.png',
      '/projects/Financial Intelligence System/screenshots/user credintials/finacial chatbot.png',
      '/projects/Financial Intelligence System/screenshots/user credintials/loan &EMI.png',
      '/projects/Financial Intelligence System/screenshots/user credintials/transcations.png',
      '/projects/Financial Intelligence System/screenshots/user credintials/setting.png',
    ],
    galleryAdmin: [
      '/projects/Financial Intelligence System/screenshots/admin credintials/admin login.png',
      '/projects/Financial Intelligence System/screenshots/admin credintials/admin dashboard.png',
      '/projects/Financial Intelligence System/screenshots/admin credintials/user managemnt.png',
      '/projects/Financial Intelligence System/screenshots/admin credintials/transaction monitor.png',
      '/projects/Financial Intelligence System/screenshots/admin credintials/system reports.png',
      '/projects/Financial Intelligence System/screenshots/admin credintials/audit trail.png',
      '/projects/Financial Intelligence System/screenshots/admin credintials/backup & restore.png',
      '/projects/Financial Intelligence System/screenshots/admin credintials/admin settings.png',
      '/projects/Financial Intelligence System/screenshots/admin credintials/activiy logs.png',
    ],
  },
  {
    id: 'resume',
    title: 'AI Resume Analyzer',
    tagline: 'Intelligent tool that scores resumes against job descriptions, delivers ATS feedback, and actionable improvements.',
    image: '/projects/Ai Resume Analyzer/ChatGPT Image Aug 8, 2026, 10_21_06 PM.png',
    stack: ['React', 'Node.js', 'OpenAI', 'NLP'],
    liveUrl: null,
    caseStudy: '/projects/Ai Resume Analyzer/ai-resume-analyzer-job-matcher-case-study.md',
    hasGallery: false,
    galleryUser: [],
    galleryAdmin: [],
  },
];

interface Props { goToChapter?: (i: number) => void; }

export default function WhatIBuiltPage({ goToChapter: _ }: Props) {
  const [gallery, setGallery] = useState<null | typeof projects[0]>(null);
  const [galleryTab, setGalleryTab] = useState<'user' | 'admin'>('user');

  return (
    <div className="animate-fade-up">
      <p className="font-serif italic mb-8" style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.25rem)', color: '#8c7a5f' }}>
        "Ideas become meaningful when they become something people can use."
      </p>

      <div className="flex flex-col gap-8">
        {projects.map((p, i) => (
          <div key={p.id} className="animate-fade-up grid md:grid-cols-2 gap-6 items-center p-5 rounded-md"
               style={{ animationDelay: `${i * 0.1}s`, background: 'rgba(244,236,216,0.6)', border: '1px solid rgba(197,168,130,0.2)' }}>
            {/* Image */}
            <div className="rounded overflow-hidden" style={{ aspectRatio: '16/9', background: '#e8ddd0' }}>
              <img src={p.image} alt={p.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                   onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
            </div>

            {/* Info */}
            <div className="flex flex-col gap-4">
              <div>
                <h3 className="font-serif font-bold" style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)', color: '#800020', marginBottom: 8 }}>
                  {p.title}
                </h3>
                <p className="font-sans leading-relaxed" style={{ fontSize: 'clamp(0.82rem, 1.3vw, 0.92rem)', color: 'rgba(54,69,79,0.7)' }}>
                  {p.tagline}
                </p>
              </div>

              {/* Stack */}
              <div className="flex flex-wrap gap-2">
                {p.stack.map((t, j) => (
                  <span key={j} style={{ fontFamily: 'Inter', fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: 2, background: 'rgba(128,0,32,0.08)', color: '#800020' }}>
                    {t}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                <a href={p.caseStudy} target="_blank" rel="noreferrer"
                   style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '10px 20px', background: '#3a2a22', color: '#f4ecd8', borderRadius: 2, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  Case Study ↗
                </a>
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noreferrer"
                     style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '10px 20px', background: 'transparent', color: '#3a2a22', borderRadius: 2, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6, border: '1.5px solid rgba(58,42,34,0.4)' }}>
                    View Live ↗
                  </a>
                )}
                {p.hasGallery && (
                  <button onClick={() => { setGallery(p); setGalleryTab('user'); }}
                          style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '10px 20px', background: 'transparent', color: '#8c7a5f', borderRadius: 2, border: '1.5px solid rgba(140,122,95,0.4)', cursor: 'pointer' }}>
                    Gallery
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Gallery Modal */}
      {gallery && (
        <div className="fixed inset-0 z-[200] overflow-y-auto" style={{ background: 'rgba(22,18,15,0.97)' }}>
          <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4" style={{ background: 'rgba(22,18,15,0.98)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
            <h3 className="font-serif text-white" style={{ fontSize: '1.3rem' }}>{gallery.title}</h3>
            <button onClick={() => setGallery(null)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: 24, lineHeight: 1 }}>✕</button>
          </div>

          <div className="max-w-5xl mx-auto px-6 py-8">
            {gallery.galleryAdmin.length > 0 && (
              <div className="flex gap-2 mb-8">
                {(['user', 'admin'] as const).map(t => (
                  <button key={t} onClick={() => setGalleryTab(t)}
                          style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '8px 20px', borderRadius: 2, border: 'none', cursor: 'pointer', background: galleryTab === t ? '#c4a976' : 'rgba(255,255,255,0.07)', color: galleryTab === t ? '#16120f' : 'rgba(255,255,255,0.4)' }}>
                    {t === 'user' ? 'User View' : 'Admin View'}
                  </button>
                ))}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-12">
              {(galleryTab === 'user' ? gallery.galleryUser : gallery.galleryAdmin).map((src, i) => (
                <div key={i} className="rounded overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                  <img src={src} alt="" className="w-full h-auto" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
