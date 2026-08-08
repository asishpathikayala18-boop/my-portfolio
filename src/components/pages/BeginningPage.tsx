const timeline = [
  { year: '2021', title: 'Entered Computer Science', desc: 'Began my B.Tech in Computer Science Engineering, sparking a deep curiosity for logic, systems, and problem solving.' },
  { year: '2022', title: 'First Lines of Code', desc: 'Discovered programming through Python and C++. The feeling of a program working for the first time was unforgettable.' },
  { year: '2022', title: 'Web Development Begins', desc: 'Fell in love with building interfaces. HTML, CSS, and JavaScript became my second language.' },
  { year: '2023', title: 'Building Real Projects', desc: 'Moved beyond tutorials. Started building complete, functional applications that solved real problems.' },
  { year: '2023', title: 'Exploring AI & Data', desc: 'Integrated machine learning models and financial data APIs into projects, unlocking a new dimension of software.' },
  { year: '2024', title: 'AshKara Technologies', desc: 'Founded a venture to transform ideas into scalable, intelligent products — the story continues.' },
];

interface Props { goToChapter?: (i: number) => void; }

export default function BeginningPage({ goToChapter: _ }: Props) {
  return (
    <div className="animate-fade-up">
      <p className="font-serif italic mb-10" style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)', color: '#8c7a5f' }}>
        "Every expert was once a beginner. Every journey begins with a single step."
      </p>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[60px] md:left-[76px] top-0 bottom-0 w-px" style={{ background: 'rgba(197,168,130,0.3)' }} />

        <div className="flex flex-col gap-8">
          {timeline.map((item, i) => (
            <div key={i} className="flex gap-6 md:gap-10 items-start animate-fade-up"
                 style={{ animationDelay: `${i * 0.08}s` }}>
              {/* Year bubble */}
              <div className="shrink-0 flex flex-col items-center" style={{ width: 60, marginTop: 2 }}>
                <div className="rounded-full flex items-center justify-center font-sans font-bold z-10 relative"
                     style={{ width: 44, height: 44, background: '#f4ecd8', border: '2px solid rgba(197,168,130,0.5)', fontSize: 11, color: '#8c7a5f', letterSpacing: '0.04em' }}>
                  {item.year}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pb-2 group">
                <h3 className="font-serif font-bold mb-1.5"
                    style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: '#800020' }}>
                  {item.title}
                </h3>
                <p className="font-sans leading-relaxed" style={{ fontSize: 'clamp(0.82rem, 1.4vw, 0.95rem)', color: 'rgba(54,69,79,0.7)' }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
