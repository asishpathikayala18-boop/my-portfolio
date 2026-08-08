const caseStudies = [
  {
    project: 'Financial Intelligence System',
    file: '/projects/Financial Intelligence System/financial-intelligence-system-case-study.md',
    overview: 'A full-stack AI platform that integrates financial data, a conversational chatbot, loan & EMI calculators, and comprehensive admin controls — built to demonstrate real-world enterprise architecture.',
    sections: ['Overview', 'Problem Statement', 'Solution', 'Architecture', 'Key Features', 'Screenshots', 'Challenges', 'Learnings'],
    stack: ['React', 'Python/Flask', 'MongoDB', 'OpenAI API', 'Render'],
    impact: ['Dual-role system (User + Admin)', 'AI-driven financial chatbot', 'Real-time transaction monitoring'],
  },
  {
    project: 'AI Resume Analyzer',
    file: '/projects/Ai Resume Analyzer/ai-resume-analyzer-job-matcher-case-study.md',
    overview: 'An NLP-powered tool that compares resume content against job descriptions, produces an ATS compatibility score, and delivers tailored suggestions to improve interview callback rates.',
    sections: ['Overview', 'Problem', 'Solution', 'Model Design', 'Features', 'Results', 'Learnings'],
    stack: ['React', 'Node.js', 'OpenAI', 'NLP processing'],
    impact: ['ATS scoring engine', 'Section-by-section feedback', 'Keyword gap analysis'],
  },
];

interface Props { goToChapter?: (i: number) => void; }

export default function BehindTheWorkPage({ goToChapter: _ }: Props) {
  return (
    <div className="animate-fade-up">
      <p className="font-serif italic mb-10" style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.25rem)', color: '#8c7a5f' }}>
        "Good work is not just what you build — it's how you think through what to build."
      </p>

      <div className="flex flex-col gap-10">
        {caseStudies.map((cs, i) => (
          <div key={i} className="animate-fade-up" style={{ animationDelay: `${i * 0.12}s` }}>
            <div className="flex flex-col md:flex-row gap-6 p-6 rounded-md"
                 style={{ background: 'rgba(244,236,216,0.5)', border: '1px solid rgba(197,168,130,0.2)' }}>
              {/* Left: info */}
              <div className="flex-1">
                <h3 className="font-serif font-bold mb-3" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', color: '#800020' }}>
                  {cs.project}
                </h3>
                <p className="font-sans leading-relaxed mb-4" style={{ fontSize: 'clamp(0.82rem, 1.3vw, 0.92rem)', color: 'rgba(54,69,79,0.7)' }}>
                  {cs.overview}
                </p>

                {/* Impact points */}
                <ul className="flex flex-col gap-2 mb-5">
                  {cs.impact.map((pt, j) => (
                    <li key={j} className="flex items-center gap-3 font-sans" style={{ fontSize: 'clamp(0.78rem, 1.2vw, 0.88rem)', color: 'rgba(54,69,79,0.65)' }}>
                      <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#800020', flexShrink: 0 }} />
                      {pt}
                    </li>
                  ))}
                </ul>

                {/* Stack */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {cs.stack.map((t, j) => (
                    <span key={j} style={{ fontFamily: 'Inter', fontSize: 10, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: 2, background: 'rgba(128,0,32,0.07)', color: '#800020' }}>
                      {t}
                    </span>
                  ))}
                </div>

                <a href={cs.file} target="_blank" rel="noreferrer"
                   style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '10px 22px', background: '#3a2a22', color: '#f4ecd8', borderRadius: 2, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  Read Full Case Study ↗
                </a>
              </div>

              {/* Right: sections list */}
              <div className="shrink-0 flex flex-col gap-1" style={{ minWidth: 160 }}>
                <p style={{ fontFamily: 'Inter', fontSize: 9, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8c7a5f', marginBottom: 8 }}>
                  Sections
                </p>
                {cs.sections.map((s, j) => (
                  <div key={j} className="flex items-center gap-2" style={{ fontFamily: 'Inter', fontSize: 12, color: 'rgba(54,69,79,0.5)' }}>
                    <span style={{ width: 14, height: 1, background: 'rgba(197,168,130,0.5)', flexShrink: 0 }} />
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
