const goals = [
  { label: 'Full-Stack Engineering', desc: 'Engineer robust, scalable systems — from the database schema to the last pixel of the UI — with craftsmanship at every layer.' },
  { label: 'AI-Powered Products', desc: 'Integrate intelligent capabilities into real products that help real people make better decisions, faster.' },
  { label: 'Open Source', desc: 'Give back to the community by publishing tools and libraries built from genuine problems encountered along the way.' },
  { label: 'Entrepreneurship', desc: 'Grow AshKara into a team of builders who care deeply about the impact of what they create.' },
];

interface Props { goToChapter?: (i: number) => void; }

export default function WhatsNextPage({ goToChapter: _ }: Props) {
  return (
    <div className="animate-fade-up">
      <p className="font-serif italic mb-10" style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.25rem)', color: '#8c7a5f' }}>
        "The horizon is not a boundary — it's an invitation."
      </p>

      <div className="flex flex-col gap-5">
        {goals.map((g, i) => (
          <div key={i} className="flex gap-5 items-start animate-fade-up" style={{ animationDelay: `${i * 0.09}s` }}>
            {/* Number */}
            <div className="shrink-0 font-mono font-bold" style={{ fontSize: 11, color: 'rgba(197,168,130,0.5)', marginTop: 4, letterSpacing: '0.1em', width: 28 }}>
              0{i + 1}
            </div>

            {/* Line */}
            <div style={{ width: 1, background: 'rgba(197,168,130,0.25)', alignSelf: 'stretch', marginRight: 8, flexShrink: 0 }} />

            {/* Content */}
            <div className="flex-1 p-4 rounded-sm" style={{ background: 'rgba(244,236,216,0.55)', border: '1px solid rgba(197,168,130,0.18)' }}>
              <h3 className="font-serif font-bold mb-2" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)', color: '#800020' }}>
                {g.label}
              </h3>
              <p className="font-sans leading-relaxed" style={{ fontSize: 'clamp(0.82rem, 1.3vw, 0.92rem)', color: 'rgba(54,69,79,0.68)' }}>
                {g.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 p-6 rounded-sm" style={{ background: 'rgba(128,0,32,0.05)', border: '1px solid rgba(128,0,32,0.15)' }}>
        <p className="font-serif italic text-center" style={{ fontSize: 'clamp(1rem, 2vw, 1.3rem)', color: '#800020', lineHeight: 1.7 }}>
          "The story isn't finished. There are chapters yet to be written — and I am looking forward to writing them."
        </p>
      </div>
    </div>
  );
}
