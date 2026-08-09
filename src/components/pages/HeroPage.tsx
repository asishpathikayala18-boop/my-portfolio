interface Props { goToChapter?: (i: number) => void; }

export default function HeroPage({ goToChapter }: Props) {
  return (
    <div className="flex flex-col items-center text-center gap-6 py-6 animate-fade-up">

      {/* Opening statement */}
      <div className="font-serif italic leading-snug max-w-lg" style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.9rem)', color: 'rgba(54,69,79,0.75)' }}>
        <p>Some things are built.</p>
        <p>Some things are discovered.</p>
        <p className="font-bold mt-1" style={{ color: '#800020' }}>This is where mine began.</p>
      </div>

      {/* Photo */}
      <div className="animate-fade-up animate-fade-up-d1 rounded-full overflow-hidden border-[3px] shrink-0"
           style={{ width: 'clamp(140px, 18vw, 210px)', height: 'clamp(140px, 18vw, 210px)', borderColor: '#8c7a5f', boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}>
        <img src="/Professional.jpeg" alt="Asish Pathikayala" className="w-full h-full object-cover"
          onError={e => { e.currentTarget.src = 'https://ui-avatars.com/api/?name=Asish+Pathikayala&background=8c7a5f&color=fff&size=256'; }} />
      </div>

      {/* Name */}
      <div className="animate-fade-up animate-fade-up-d2 flex flex-col items-center gap-2">
        <h1 className="font-serif font-bold tracking-widest uppercase leading-none"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', color: '#800020' }}>
          ASISH PATHIKAYALA
        </h1>
        <p className="font-serif italic" style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.3rem)', color: '#8c7a5f' }}>
          The Story of a CSE Graduate
        </p>
        <p className="font-sans font-semibold uppercase tracking-widest" style={{ fontSize: 'clamp(0.6rem, 1vw, 0.75rem)', color: 'rgba(54,69,79,0.55)' }}>
          Computer Science Engineer · Developer · Creator
        </p>
      </div>

      {/* CTA */}
      <div className="animate-fade-up animate-fade-up-d3 flex flex-col items-center gap-4 pt-2">
        <a href="/Asish resume.pdf" download
           style={{ background: '#3a2a22', color: '#f4ecd8', padding: '12px 32px', fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', borderRadius: 2, display: 'inline-flex', textDecoration: 'none', transition: 'background 0.2s' }}
           onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#2a1a12'; }}
           onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#3a2a22'; }}>
          Download Resume
        </a>

        <div className="flex gap-8" style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(54,69,79,0.4)' }}>
          <a href="mailto:asishpathikayala18@gmail.com" style={{ textDecoration: 'none', color: 'inherit' }}
             onMouseEnter={e => (e.currentTarget.style.color = '#800020')} onMouseLeave={e => (e.currentTarget.style.color = '')}>Email</a>
          <a href="https://www.linkedin.com/in/asishpathikayala" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}
             onMouseEnter={e => (e.currentTarget.style.color = '#800020')} onMouseLeave={e => (e.currentTarget.style.color = '')}>LinkedIn</a>
          <a href="https://github.com/asishpathikayala18-boop" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}
             onMouseEnter={e => (e.currentTarget.style.color = '#800020')} onMouseLeave={e => (e.currentTarget.style.color = '')}>GitHub</a>
        </div>
      </div>

      {/* Scroll cue */}
      {goToChapter && (
        <button onClick={() => goToChapter(1)} className="animate-fade-up animate-fade-up-d4 flex flex-col items-center gap-1.5 mt-2 group"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <span style={{ fontFamily: 'Inter', fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(140,122,95,0.5)', fontWeight: 600 }}>Explore my story</span>
          <svg width="14" height="20" viewBox="0 0 14 20" fill="none" style={{ animation: 'fadeUp 1.5s ease infinite alternate' }}>
            <path d="M7 0v16M1 10l6 6 6-6" stroke="#8c7a5f" strokeWidth="1.2" strokeOpacity="0.5"/>
          </svg>
        </button>
      )}
    </div>
  );
}
