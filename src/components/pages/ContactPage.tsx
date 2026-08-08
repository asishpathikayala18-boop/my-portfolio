interface Props { goToChapter?: (i: number) => void; }

export default function ContactPage({ goToChapter: _ }: Props) {
  return (
    <div className="animate-fade-up flex flex-col items-center text-center gap-8 py-4">

      <p className="font-serif italic max-w-lg" style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.25rem)', color: '#8c7a5f' }}>
        "Every ending is simply the beginning of a new chapter."
      </p>

      <div>
        <h2 className="font-serif font-bold" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: '#800020', letterSpacing: '0.04em', marginBottom: 8 }}>
          Let's Connect
        </h2>
        <p className="font-sans max-w-md mx-auto" style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1rem)', color: 'rgba(54,69,79,0.65)', lineHeight: 1.7 }}>
          If you're looking for a passionate developer to join your team or collaborate on something meaningful, I'd love to hear from you.
        </p>
      </div>

      {/* Contact cards */}
      <div className="flex flex-wrap justify-center gap-5">
        {[
          { label: 'Email', value: 'asishpathikayala18@gmail.com', href: 'mailto:asishpathikayala18@gmail.com' },
          { label: 'Phone', value: '+91 8367666773', href: 'tel:+918367666773' },
        ].map((c, i) => (
          <a key={i} href={c.href} className="flex flex-col items-center gap-2 no-underline p-5 rounded-sm transition-all"
             style={{ minWidth: 200, background: 'rgba(244,236,216,0.6)', border: '1px solid rgba(197,168,130,0.25)', textDecoration: 'none' }}
             onMouseEnter={e => (e.currentTarget.style.borderColor = '#8c7a5f')}
             onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(197,168,130,0.25)')}>
            <span style={{ fontFamily: 'Inter', fontSize: 9, fontWeight: 700, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8c7a5f' }}>
              {c.label}
            </span>
            <span className="font-serif" style={{ fontSize: 'clamp(0.82rem, 1.4vw, 0.97rem)', color: '#36454f' }}>
              {c.value}
            </span>
          </a>
        ))}
      </div>

      {/* Social links */}
      <div className="flex gap-6">
        {[
          { label: 'GitHub',   href: 'https://github.com/asishpathikayala18-boop' },
          { label: 'LinkedIn', href: 'https://www.linkedin.com/in/asishpathikayala' },
        ].map((s, i) => (
          <a key={i} href={s.href} target="_blank" rel="noreferrer" className="no-underline"
             style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.25em', textTransform: 'uppercase', padding: '10px 28px', border: '1.5px solid rgba(58,42,34,0.3)', borderRadius: 2, color: '#3a2a22', textDecoration: 'none', transition: 'all 0.2s' }}
             onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = '#3a2a22'; (e.currentTarget as HTMLAnchorElement).style.color = '#f4ecd8'; }}
             onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'; (e.currentTarget as HTMLAnchorElement).style.color = '#3a2a22'; }}>
            {s.label}
          </a>
        ))}
      </div>

      {/* Resume */}
      <a href="/Asish resume.pdf" download
         style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', padding: '12px 32px', background: '#3a2a22', color: '#f4ecd8', borderRadius: 2, textDecoration: 'none', transition: 'background 0.2s' }}
         onMouseEnter={e => (e.currentTarget.style.background = '#2a1a12')}
         onMouseLeave={e => (e.currentTarget.style.background = '#3a2a22')}>
        Download Resume
      </a>
    </div>
  );
}
