import { useState } from 'react';
import GalleryModal, { type GalleryImage } from '../GalleryModal';
import MarkdownReaderModal from '../MarkdownReaderModal';

interface Props { goToChapter?: (i: number) => void; }

const ashkaraGallery: GalleryImage[] = [
  { src: '/projects/ashkara technologies/screenshots/hero.png', label: 'Live Platform Hero — India’s Engineering Project Platform' },
  { src: '/projects/ashkara technologies/screenshots/project-vault.png', label: 'Project Vault — 150+ Searchable Engineering Projects' },
  { src: '/projects/ashkara technologies/screenshots/project-detail.png', label: 'Project Detail Blueprint, Architecture & Stack' },
  { src: '/projects/ashkara technologies/screenshots/about.png', label: 'About AshKara — Mission, Vision & Engineering Standards' },
  { src: '/projects/ashkara technologies/screenshots/contact.png', label: 'Consultation & Custom Project Inquiry Portal' },
  { src: '/projects/ashkara technologies/screenshots/launch-poster.png', label: 'AshKara Technologies Official Launch Poster' },
  { src: '/projects/ashkara technologies/screenshots/packages.png', label: 'Starter, Advanced & Premium Project Packages' },
];

const domains = [
  'Artificial Intelligence', 'Machine Learning', 'Data Science', 'MERN Stack',
  'Cloud Computing', 'Cyber Security', 'IoT Systems', 'Android',
  'ECE', 'EEE', 'Mechanical', 'Civil',
];

const pillars = [
  {
    step: '01',
    title: 'Project Vault & Discovery',
    desc: 'A searchable catalog of 150+ engineering builds across 12 domains — complete with problem statements, architecture diagrams, and real-world applications.',
  },
  {
    step: '02',
    title: 'Complete Delivery Package',
    desc: 'Clients receive production-structured source code, technical documentation, PPT decks, GitHub setup guidance, and live cloud deployment support.',
  },
  {
    step: '03',
    title: 'Full-Stack Admin Control Center',
    desc: 'Backed by a secure React + Node.js + MongoDB admin dashboard for managing client leads, project blueprints, media assets, and analytics.',
  },
];

export default function AshKaraPage({ goToChapter: _ }: Props) {
  const [showGallery, setShowGallery] = useState(false);
  const [activeDoc, setActiveDoc] = useState<null | { title: string; filePath: string }>(null);

  return (
    <div className="animate-fade-up">
      <p className="font-serif italic mb-8" style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.25rem)', color: '#8c7a5f' }}>
        "Ideas that want to become real — built into a live engineering business platform."
      </p>

      {/* Top Showcase: Live Preview + Clear Startup Pitch */}
      <div
        className="grid md:grid-cols-12 gap-6 items-center p-5 sm:p-6 rounded-md mb-8"
        style={{ background: 'rgba(244,236,216,0.68)', border: '1px solid rgba(197,168,130,0.28)' }}
      >
        {/* Live screenshot */}
        <div
          className="md:col-span-5 rounded overflow-hidden cursor-pointer relative group"
          style={{ aspectRatio: '16/10', background: '#040810', border: '1px solid rgba(197,168,130,0.25)' }}
          onClick={() => setShowGallery(true)}
        >
          <img
            src="/projects/ashkara technologies/screenshots/hero.png"
            alt="AshKara Technologies Live Platform"
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <span
            style={{
              position: 'absolute',
              bottom: 8,
              right: 8,
              fontFamily: 'Inter',
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              padding: '4px 10px',
              borderRadius: 2,
              background: 'rgba(22,18,15,0.85)',
              color: '#f4ecd8',
            }}
          >
            Preview Gallery ({ashkaraGallery.length})
          </span>
        </div>

        {/* Startup overview */}
        <div className="md:col-span-7 flex flex-col gap-4">
          <div>
            <p style={{ fontFamily: 'Inter', fontSize: 9, fontWeight: 700, letterSpacing: '0.28em', textTransform: 'uppercase', color: '#8c7a5f', marginBottom: 6 }}>
              Startup Venture · Live Platform
            </p>
            <h3 className="font-serif font-bold mb-2" style={{ fontSize: 'clamp(1.25rem, 2.4vw, 1.7rem)', color: '#800020', lineHeight: 1.2 }}>
              AshKara Technologies
            </h3>
            <p className="font-sans leading-relaxed" style={{ fontSize: 'clamp(0.84rem, 1.35vw, 0.94rem)', color: 'rgba(54,69,79,0.78)' }}>
              AshKara Technologies is my business platform built to bridge the gap between academic theory and real-world engineering. It helps engineering students, researchers, and early founders go from idea to deployed software — providing structured project blueprints, clean source code, documentation, and hands-on deployment mentorship.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href="https://ashkara-technologies.vercel.app"
              target="_blank"
              rel="noreferrer"
              style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '10px 20px', background: '#800020', color: '#f4ecd8', borderRadius: 2, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              Visit Live Site ↗
            </a>
            <button
              onClick={() => setShowGallery(true)}
              style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '10px 18px', background: 'transparent', color: '#3a2a22', borderRadius: 2, border: '1.5px solid rgba(58,42,34,0.38)', cursor: 'pointer' }}
            >
              Gallery ({ashkaraGallery.length})
            </button>
            <button
              onClick={() => setActiveDoc({ title: 'AshKara Technologies — Case Study', filePath: '/projects/ashkara technologies/case_study.md' })}
              style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '10px 18px', background: '#3a2a22', color: '#f4ecd8', borderRadius: 2, border: 'none', cursor: 'pointer' }}
            >
              Case Study
            </button>
            <button
              onClick={() => setActiveDoc({ title: 'AshKara Technologies — README', filePath: '/projects/ashkara technologies/README.md' })}
              style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', padding: '10px 18px', background: 'transparent', color: '#8c7a5f', borderRadius: 2, border: '1.5px solid rgba(140,122,95,0.45)', cursor: 'pointer' }}
            >
              README
            </button>
          </div>
        </div>
      </div>

      {/* Platform Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { value: '150+', label: 'Project Blueprints', detail: 'Searchable architectures in the Project Vault' },
          { value: '12', label: 'Engineering Domains', detail: 'Software, AI/ML, Cloud, IoT & Core Branches' },
          { value: 'Full-Stack', label: 'Business Platform', detail: 'Public portal + JWT Admin Control Center' },
        ].map((stat, i) => (
          <div key={i} className="p-4 rounded-sm" style={{ background: 'rgba(244,236,216,0.55)', border: '1px solid rgba(197,168,130,0.2)' }}>
            <p className="font-serif font-bold" style={{ fontSize: 'clamp(1.25rem, 2.2vw, 1.6rem)', color: '#800020' }}>{stat.value}</p>
            <p style={{ fontFamily: 'Inter', fontSize: 10, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#5c4033', marginTop: 2 }}>{stat.label}</p>
            <p className="font-sans mt-1" style={{ fontSize: 12, color: 'rgba(54,69,79,0.65)' }}>{stat.detail}</p>
          </div>
        ))}
      </div>

      {/* How the Business Works */}
      <div className="mb-8">
        <p style={{ fontFamily: 'Inter', fontSize: 9, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8c7a5f', marginBottom: 14 }}>
          How AshKara Operates
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {pillars.map((item, i) => (
            <div key={i} className="p-5 rounded-sm animate-fade-up" style={{ animationDelay: `${i * 0.08}s`, background: 'rgba(244,236,216,0.55)', border: '1px solid rgba(197,168,130,0.2)' }}>
              <span className="font-mono font-bold block mb-2" style={{ fontSize: 11, color: '#8c7a5f', letterSpacing: '0.15em' }}>{item.step}</span>
              <h4 className="font-serif font-bold mb-2" style={{ fontSize: '1.02rem', color: '#800020' }}>{item.title}</h4>
              <p className="font-sans" style={{ fontSize: '0.84rem', color: 'rgba(54,69,79,0.72)', lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Domains Covered */}
      <div className="p-5 rounded-sm" style={{ background: 'rgba(128,0,32,0.04)', border: '1px solid rgba(128,0,32,0.14)' }}>
        <p style={{ fontFamily: 'Inter', fontSize: 9, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8c7a5f', marginBottom: 12 }}>
          12 Domains Served on the Platform
        </p>
        <div className="flex flex-wrap gap-2">
          {domains.map((d) => (
            <span
              key={d}
              style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 600, padding: '5px 11px', borderRadius: 2, background: 'rgba(244,236,216,0.85)', border: '1px solid rgba(197,168,130,0.35)', color: '#36454f' }}
            >
              {d}
            </span>
          ))}
        </div>
      </div>

      {showGallery && (
        <GalleryModal
          title="AshKara Technologies"
          subtitle="Live Business Platform & Brand Assets — ashkara-technologies.vercel.app"
          images={ashkaraGallery}
          onClose={() => setShowGallery(false)}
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
