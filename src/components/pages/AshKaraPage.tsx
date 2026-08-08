interface Props { goToChapter?: (i: number) => void; }

export default function AshKaraPage({ goToChapter: _ }: Props) {
  return (
    <div className="animate-fade-up">
      <p className="font-serif italic mb-8" style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.25rem)', color: '#8c7a5f' }}>
        "Ideas that want to become real."
      </p>

      {/* Hero image */}
      <div className="rounded-md overflow-hidden mb-8" style={{ aspectRatio: '21/7', background: '#e8ddd0', border: '1px solid rgba(197,168,130,0.2)' }}>
        <img src="/projects/ashkara technologies/ChatGPT Image Aug 8, 2026, 10_29_38 PM.png"
             alt="AshKara Technologies" className="w-full h-full object-cover" />
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Genesis */}
        <div>
          <h3 className="font-serif font-bold mb-3" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.35rem)', color: '#800020' }}>
            The Genesis
          </h3>
          <p className="font-sans leading-relaxed" style={{ fontSize: 'clamp(0.83rem, 1.4vw, 0.95rem)', color: 'rgba(54,69,79,0.72)' }}>
            AshKara Technologies was born from the belief that the gap between complex technology and everyday human needs shouldn't exist. It's a venture aimed at crafting intelligent, scalable, and impactful software that genuinely helps people.
          </p>
        </div>

        {/* Pillars */}
        <div className="flex flex-col gap-4">
          {[
            { label: 'Mission', text: 'Deliver AI-driven tools and web applications that simplify the complex — for businesses and individuals alike.' },
            { label: 'Vision', text: 'Lead a team where every product leaves a lasting, positive impact on how people work and think.' },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-sm" style={{ background: 'rgba(244,236,216,0.6)', border: '1px solid rgba(197,168,130,0.2)' }}>
              <p style={{ fontFamily: 'Inter', fontSize: 9, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8c7a5f', marginBottom: 6 }}>{item.label}</p>
              <p className="font-sans" style={{ fontSize: 'clamp(0.82rem, 1.3vw, 0.92rem)', color: 'rgba(54,69,79,0.7)', lineHeight: 1.6 }}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Innovation pillars */}
      <div>
        <p style={{ fontFamily: 'Inter', fontSize: 9, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8c7a5f', marginBottom: 16 }}>Focus Areas</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { title: 'Web Ecosystems',  desc: 'Fast, scalable platforms built for the modern web.' },
            { title: 'AI Integration',  desc: 'Embedding intelligent capabilities into everyday applications.' },
            { title: 'Data Analytics', desc: 'Transforming raw data into actionable intelligence.' },
          ].map((f, i) => (
            <div key={i} className="p-5 rounded-sm animate-fade-up" style={{ animationDelay: `${i * 0.1}s`, background: 'rgba(244,236,216,0.5)', border: '1px solid rgba(197,168,130,0.18)' }}>
              <h4 className="font-serif font-bold mb-2" style={{ fontSize: '1rem', color: '#36454f' }}>{f.title}</h4>
              <p className="font-sans" style={{ fontSize: '0.84rem', color: 'rgba(54,69,79,0.6)', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <a href="/projects/ashkara technologies/case_study.md" target="_blank" rel="noreferrer"
           style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '10px 22px', background: '#3a2a22', color: '#f4ecd8', borderRadius: 2, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          Read Case Study ↗
        </a>
      </div>
    </div>
  );
}
