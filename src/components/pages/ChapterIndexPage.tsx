interface Props { goToChapter?: (i: number) => void; }

const chapters = [
  { number: '01', title: 'My Beginning',    subtitle: 'Education & Journey',      index: 2 },
  { number: '02', title: 'What I Learned',  subtitle: 'Skills & Certifications',  index: 3 },
  { number: '03', title: 'What I Built',    subtitle: 'Projects',                 index: 4 },
  { number: '04', title: 'Behind the Work', subtitle: 'Case Studies',             index: 5 },
  { number: '05', title: 'AshKara',         subtitle: 'Ideas & Vision',           index: 6 },
  { number: '06', title: "What's Next",     subtitle: 'Future & Goals',           index: 7 },
  { number: '07', title: "Let's Connect",   subtitle: 'Contact',                  index: 8 },
];

export default function ChapterIndexPage({ goToChapter }: Props) {
  return (
    <div className="animate-fade-up max-w-3xl mx-auto">

      {/* Header */}
      <div className="mb-10">
        <p className="font-sans font-bold uppercase mb-2"
           style={{ fontSize: 10, letterSpacing: '0.4em', color: 'rgba(140,122,95,0.5)' }}>
          Table of Contents
        </p>
        <h2 className="font-serif font-bold"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: '#800020', lineHeight: 1.1 }}>
          Where would you like to go?
        </h2>
      </div>

      {/* Chapter grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {chapters.map((ch, i) => (
          <button
            key={ch.number}
            onClick={() => goToChapter && goToChapter(ch.index)}
            className="animate-fade-up group text-left flex items-center gap-5 p-5 rounded-sm transition-all"
            style={{
              animationDelay: `${i * 0.06}s`,
              background: 'rgba(244,236,216,0.5)',
              border: '1px solid rgba(197,168,130,0.2)',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(128,0,32,0.06)';
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(128,0,32,0.25)';
              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 20px rgba(0,0,0,0.07)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(244,236,216,0.5)';
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(197,168,130,0.2)';
              (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
            }}
          >
            {/* Number */}
            <span className="font-mono font-bold shrink-0"
                  style={{ fontSize: 13, color: 'rgba(197,168,130,0.6)', letterSpacing: '0.05em', width: 28 }}>
              {ch.number}
            </span>

            {/* Divider */}
            <div style={{ width: 1, height: 36, background: 'rgba(197,168,130,0.25)', flexShrink: 0 }} />

            {/* Text */}
            <div className="flex flex-col gap-0.5">
              <span className="font-serif font-bold transition-colors"
                    style={{ fontSize: 'clamp(0.95rem, 1.6vw, 1.15rem)', color: '#36454f' }}>
                {ch.title}
              </span>
              <span className="font-sans"
                    style={{ fontSize: 11, color: 'rgba(140,122,95,0.65)', letterSpacing: '0.05em' }}>
                {ch.subtitle}
              </span>
            </div>

            {/* Arrow */}
            <svg className="ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                 width="14" height="14" viewBox="0 0 24 24" fill="none"
                 stroke="#800020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        ))}
      </div>

      {/* Tip */}
      <p className="mt-8 font-sans text-center"
         style={{ fontSize: 11, color: 'rgba(140,122,95,0.45)', letterSpacing: '0.05em' }}>
        You can also use <span style={{ fontWeight: 700 }}>↑ ↓</span> arrow keys or scroll to navigate between chapters.
      </p>
    </div>
  );
}
