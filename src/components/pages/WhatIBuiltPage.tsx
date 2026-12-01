import { useState } from 'react';
import GalleryModal, { type GalleryImage } from '../GalleryModal';
import MarkdownReaderModal from '../MarkdownReaderModal';

interface ProjectItem {
  id: string;
  badge?: string;
  title: string;
  tagline: string;
  image: string;
  stack: string[];
  liveUrl: string | null;
  docLabel: string;
  docFile: string;
  galleryUser: GalleryImage[];
  galleryAdmin: GalleryImage[];
  chapterJump?: { label: string; index: number };
}

const projects: ProjectItem[] = [
  {
    id: 'fis',
    badge: 'Flagship AI Platform · Live',
    title: 'Financial Intelligence System',
    tagline: 'AI-powered personal finance platform with real-time analytics, a conversational financial chatbot, loan & EMI tools, and full admin controls.',
    image: '/projects/Financial Intelligence System/screenshots/user credintials/user login dashboard.png',
    stack: ['React', 'Python', 'AI', 'Financial APIs'],
    liveUrl: 'https://financial-intelligence-system-with.onrender.com',
    docLabel: 'Case Study',
    docFile: '/projects/Financial Intelligence System/financial-intelligence-system-case-study.md',
    galleryUser: [
      { src: '/projects/Financial Intelligence System/screenshots/user credintials/user login dashboard.png', label: 'User Login & Overview Dashboard' },
      { src: '/projects/Financial Intelligence System/screenshots/user credintials/dashboard (2).png', label: 'Personal Finance Summary' },
      { src: '/projects/Financial Intelligence System/screenshots/user credintials/analytics.png', label: 'Spending & Cashflow Analytics' },
      { src: '/projects/Financial Intelligence System/screenshots/user credintials/finacial chatbot.png', label: 'AI Financial Assistant Chatbot' },
      { src: '/projects/Financial Intelligence System/screenshots/user credintials/loan &EMI.png', label: 'Loan & EMI Planner' },
      { src: '/projects/Financial Intelligence System/screenshots/user credintials/transcations.png', label: 'Transactions Tracker' },
      { src: '/projects/Financial Intelligence System/screenshots/user credintials/setting.png', label: 'User Settings' },
    ],
    galleryAdmin: [
      { src: '/projects/Financial Intelligence System/screenshots/admin credintials/admin login.png', label: 'Admin Authentication' },
      { src: '/projects/Financial Intelligence System/screenshots/admin credintials/admin dashboard.png', label: 'Admin Control Dashboard' },
      { src: '/projects/Financial Intelligence System/screenshots/admin credintials/user managemnt.png', label: 'User Management' },
      { src: '/projects/Financial Intelligence System/screenshots/admin credintials/transaction monitor.png', label: 'Transaction Monitor' },
      { src: '/projects/Financial Intelligence System/screenshots/admin credintials/system reports.png', label: 'System Reports' },
      { src: '/projects/Financial Intelligence System/screenshots/admin credintials/audit trail.png', label: 'Audit Trail' },
      { src: '/projects/Financial Intelligence System/screenshots/admin credintials/backup & restore.png', label: 'Backup & Restore' },
      { src: '/projects/Financial Intelligence System/screenshots/admin credintials/admin settings.png', label: 'Admin Settings' },
      { src: '/projects/Financial Intelligence System/screenshots/admin credintials/activiy logs.png', label: 'Activity Logs' },
    ],
  },
  {
    id: 'ashkara',
    badge: 'Startup Business Platform · Live',
    title: 'AshKara Technologies',
    tagline: 'My engineering venture platform serving 150+ project blueprints across 12 domains — complete with source code, architecture guides, client inquiries, and an admin control center.',
    image: '/projects/ashkara technologies/screenshots/hero.png',
    stack: ['React 19', 'TypeScript', 'Node.js', 'MongoDB', 'Vercel'],
    liveUrl: 'https://ashkara-technologies.vercel.app',
    docLabel: 'Read README',
    docFile: '/projects/ashkara technologies/README.md',
    galleryUser: [
      { src: '/projects/ashkara technologies/screenshots/hero.png', label: 'Live Platform Hero & Value Proposition' },
      { src: '/projects/ashkara technologies/screenshots/project-vault.png', label: 'Project Vault — 150+ Searchable Engineering Projects' },
      { src: '/projects/ashkara technologies/screenshots/project-detail.png', label: 'Project Detail Blueprint & Tech Stack' },
      { src: '/projects/ashkara technologies/screenshots/about.png', label: 'About AshKara — Mission & Vision' },
      { src: '/projects/ashkara technologies/screenshots/contact.png', label: 'Client Consultation & Inquiry Portal' },
      { src: '/projects/ashkara technologies/screenshots/launch-poster.png', label: 'Official Launch Poster' },
      { src: '/projects/ashkara technologies/screenshots/packages.png', label: 'Project Packages & Service Tiers' },
    ],
    galleryAdmin: [],
    chapterJump: { label: 'Startup Story →', index: 6 },
  },
  {
    id: 'providence',
    badge: 'Bilingual Web App · Live',
    title: 'Providence — Vedic Astrology & Panchangam',
    tagline: 'Bilingual (Telugu & English) Vedic astrology platform featuring birth chart (Lagna Kundali) generation, 120-year Vimshottari Mahadasha timelines, daily Navagraha colors, and an interactive Telugu Panchangam calendar.',
    image: '/projects/Providence/screenshots/birth-details.png',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Lahiri Engine', 'Netlify'],
    liveUrl: 'https://harmonious-queijadas-eea718.netlify.app/',
    docLabel: 'Read README',
    docFile: '/projects/Providence/README.md',
    galleryUser: [
      { src: '/projects/Providence/screenshots/birth-details.png', label: 'Birth Details Input & Precision Engine' },
      { src: '/projects/Providence/screenshots/telugu-reading.png', label: 'Full Bilingual Telugu & English Horoscope Reading' },
      { src: '/projects/Providence/screenshots/daily-colors.png', label: 'Daily Navagraha Lucky Clothing Colors' },
      { src: '/projects/Providence/screenshots/kundali-dasha.png', label: 'Classical Diamond Lagna Kundali & Mahadasha Chart' },
      { src: '/projects/Providence/screenshots/telugu-calendar.png', label: 'Interactive Telugu Panchangam Calendar' },
    ],
    galleryAdmin: [],
  },
  {
    id: 'resume-analyzer',
    badge: 'AI / NLP Project',
    title: 'AI Resume Analyzer',
    tagline: 'Intelligent tool that scores resumes against job descriptions, delivers ATS compatibility feedback, and highlights keyword gaps.',
    image: '/projects/Ai Resume Analyzer/ChatGPT Image Aug 8, 2026, 10_21_06 PM.png',
    stack: ['React', 'Node.js', 'OpenAI', 'NLP'],
    liveUrl: null,
    docLabel: 'Case Study',
    docFile: '/projects/Ai Resume Analyzer/ai-resume-analyzer-job-matcher-case-study.md',
    galleryUser: [],
    galleryAdmin: [],
  },
  {
    id: 'resume-builder',
    badge: 'My First Frontend Website · Live',
    title: 'Future of India — Resume & CV Builder',
    tagline: 'The very first website I built when starting frontend development — a browser-based resume & CV builder with 6 career domains, live split-screen preview, local profile auto-fill, and PDF/DOCX export.',
    image: '/projects/Resume Builder/screenshots/home.png',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'Render'],
    liveUrl: 'https://resume-and-cv-builder.onrender.com',
    docLabel: 'Read README',
    docFile: '/projects/Resume Builder/README.md',
    galleryUser: [
      { src: '/projects/Resume Builder/screenshots/home.png', label: 'Landing Page — Profile Setup & Builder Launcher' },
      { src: '/projects/Resume Builder/screenshots/resume-builder.png', label: 'ATS-Friendly Resume Builder with Live Preview' },
      { src: '/projects/Resume Builder/screenshots/cv-builder.png', label: 'Curriculum Vitae (CV) Builder with Draft & Export Controls' },
    ],
    galleryAdmin: [],
  },
];

interface Props { goToChapter?: (i: number) => void; }

export default function WhatIBuiltPage({ goToChapter }: Props) {
  const [gallery, setGallery] = useState<null | ProjectItem>(null);
  const [activeDoc, setActiveDoc] = useState<null | { title: string; filePath: string }>(null);

  return (
    <div className="animate-fade-up">
      <p className="font-serif italic mb-8" style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.25rem)', color: '#8c7a5f' }}>
        "Ideas become meaningful when they become something people can use."
      </p>

      <div className="flex flex-col gap-8">
        {projects.map((p, i) => (
          <div
            key={p.id}
            className="animate-fade-up grid md:grid-cols-2 gap-6 items-center p-5 rounded-md"
            style={{ animationDelay: `${i * 0.08}s`, background: 'rgba(244,236,216,0.6)', border: '1px solid rgba(197,168,130,0.22)' }}
          >
            {/* Image */}
            <div
              className="rounded overflow-hidden relative group cursor-pointer"
              style={{ aspectRatio: '16/9', background: '#e8ddd0', border: '1px solid rgba(197,168,130,0.2)' }}
              onClick={() => p.galleryUser.length > 0 && setGallery(p)}
            >
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
              />
              {p.galleryUser.length > 0 && (
                <span
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    position: 'absolute',
                    bottom: 8,
                    right: 8,
                    fontFamily: 'Inter',
                    fontSize: 9,
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    padding: '4px 10px',
                    borderRadius: 2,
                    background: 'rgba(22,18,15,0.82)',
                    color: '#f4ecd8',
                  }}
                >
                  {p.galleryUser.length + p.galleryAdmin.length} Screens
                </span>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col gap-4">
              <div>
                {p.badge && (
                  <p style={{ fontFamily: 'Inter', fontSize: 9, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#8c7a5f', marginBottom: 6 }}>
                    {p.badge}
                  </p>
                )}
                <h3 className="font-serif font-bold" style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)', color: '#800020', marginBottom: 8 }}>
                  {p.title}
                </h3>
                <p className="font-sans leading-relaxed" style={{ fontSize: 'clamp(0.82rem, 1.3vw, 0.92rem)', color: 'rgba(54,69,79,0.75)' }}>
                  {p.tagline}
                </p>
              </div>

              {/* Stack */}
              <div className="flex flex-wrap gap-2">
                {p.stack.map((t, j) => (
                  <span
                    key={j}
                    style={{ fontFamily: 'Inter', fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: 2, background: 'rgba(128,0,32,0.08)', color: '#800020' }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2.5">
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '10px 18px', background: '#800020', color: '#f4ecd8', borderRadius: 2, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    View Live ↗
                  </a>
                )}
                <button
                  onClick={() => setActiveDoc({ title: p.title, filePath: p.docFile })}
                  style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '10px 18px', background: '#3a2a22', color: '#f4ecd8', borderRadius: 2, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
                  {p.docLabel}
                </button>
                {p.galleryUser.length > 0 && (
                  <button
                    onClick={() => setGallery(p)}
                    style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '10px 18px', background: 'transparent', color: '#8c7a5f', borderRadius: 2, border: '1.5px solid rgba(140,122,95,0.45)', cursor: 'pointer' }}
                  >
                    Gallery ({p.galleryUser.length + p.galleryAdmin.length})
                  </button>
                )}
                {p.chapterJump && goToChapter && (
                  <button
                    onClick={() => goToChapter(p.chapterJump!.index)}
                    style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', padding: '10px 16px', background: 'transparent', color: '#3a2a22', borderRadius: 2, border: '1.5px solid rgba(58,42,34,0.35)', cursor: 'pointer' }}
                  >
                    {p.chapterJump.label}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {gallery && (
        <GalleryModal
          title={gallery.title}
          subtitle={gallery.badge}
          images={gallery.galleryUser}
          adminImages={gallery.galleryAdmin}
          onClose={() => setGallery(null)}
        />
      )}

      <MarkdownReaderModal
        title={activeDoc?.title ?? ''}
        filePath={activeDoc?.filePath ?? null}
        onClose={() => setActiveDoc(null)}
      />
    </div>
  );
}
