import { useState } from 'react';

const skills = [
  { cat: 'Programming',     items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++'] },
  { cat: 'Frontend',        items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion'] },
  { cat: 'Backend',         items: ['Node.js', 'Express', 'Django', 'Flask'] },
  { cat: 'Database',        items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase'] },
  { cat: 'AI & Analytics',  items: ['Machine Learning', 'Data Analysis', 'OpenAI APIs', 'Pandas'] },
  { cat: 'Tools & Cloud',   items: ['Git', 'Docker', 'AWS', 'Vercel', 'Render'] },
];

const certs = [
  { title: 'Python Full Stack Developer',   file: '/certifications/python fullstack developer.pdf' },
  { title: 'Web Full Stack Developer',      file: '/certifications/web fullstack developer.pdf' },
  { title: 'AWS Course Completion',         file: '/certifications/aws course completion.pdf' },
  { title: 'Python Course Completion',      file: '/certifications/Python_-_Course_Completion_Certificate.pdf' },
  { title: 'BrainC Bootcamp',              file: '/certifications/brainc bootcamo certificate.pdf' },
  { title: 'edX Web Development',          file: '/certifications/edx web devlopment.pdf' },
];

interface Props { goToChapter?: (i: number) => void; }

export default function WhatILearnedPage({ goToChapter: _ }: Props) {
  const [tab, setTab] = useState<'skills' | 'certs'>('skills');

  return (
    <div className="animate-fade-up">
      <p className="font-serif italic mb-8" style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.25rem)', color: '#8c7a5f' }}>
        "The most valuable investment is in the tools of your craft."
      </p>

      {/* Tab toggle */}
      <div className="flex gap-1 mb-8 p-1 rounded-sm" style={{ background: 'rgba(197,168,130,0.12)', width: 'fit-content', border: '1px solid rgba(197,168,130,0.2)' }}>
        {(['skills', 'certs'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
                  style={{
                    padding: '8px 24px',
                    fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 700,
                    letterSpacing: '0.2em', textTransform: 'uppercase',
                    borderRadius: 2, border: 'none', cursor: 'pointer', transition: 'all 0.2s',
                    background: tab === t ? '#3a2a22' : 'transparent',
                    color: tab === t ? '#f4ecd8' : 'rgba(54,69,79,0.45)',
                  }}>
            {t === 'skills' ? 'Skills' : 'Certifications'}
          </button>
        ))}
      </div>

      {tab === 'skills' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((s, i) => (
            <div key={i} className="animate-fade-up" style={{ animationDelay: `${i * 0.07}s` }}>
              <h3 className="font-sans font-bold uppercase tracking-widest mb-3"
                  style={{ fontSize: 10, color: '#8c7a5f', letterSpacing: '0.3em' }}>
                {s.cat}
              </h3>
              <div className="flex flex-wrap gap-2">
                {s.items.map((item, j) => (
                  <span key={j} style={{
                    fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 500,
                    padding: '6px 12px', borderRadius: 2,
                    background: 'rgba(244,236,216,0.8)',
                    border: '1px solid rgba(197,168,130,0.3)',
                    color: 'rgba(54,69,79,0.75)',
                  }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {certs.map((c, i) => (
            <a key={i} href={c.file} target="_blank" rel="noreferrer"
               className="animate-fade-up group flex items-center justify-between p-4 no-underline transition-all"
               style={{
                 animationDelay: `${i * 0.07}s`,
                 background: 'rgba(244,236,216,0.7)',
                 border: '1px solid rgba(197,168,130,0.25)',
                 borderRadius: 4, textDecoration: 'none',
               }}
               onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = '#8c7a5f'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 4px 16px rgba(0,0,0,0.07)'; }}
               onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(197,168,130,0.25)'; (e.currentTarget as HTMLAnchorElement).style.boxShadow = 'none'; }}>
              <div>
                <p className="font-serif font-semibold" style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)', color: '#36454f', marginBottom: 4 }}>
                  {c.title}
                </p>
                <p style={{ fontFamily: 'Inter', fontSize: 10, color: '#8c7a5f', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600 }}>
                  Certificate
                </p>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8c7a5f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5, flexShrink: 0 }}>
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
