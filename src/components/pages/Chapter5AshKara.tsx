import { Rocket, Target, Lightbulb, TrendingUp, ExternalLink } from 'lucide-react';

export default function Chapter5AshKara() {
  return (
    <div className="flex flex-col max-w-4xl mx-auto w-full animate-fade-in">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-serif text-navy font-bold border-b-2 border-navy pb-4 mb-4">
          Chapter 5: AshKara Technologies
        </h2>
        <p className="text-elegantBrown font-serif italic text-lg">
          "An Idea Becoming Reality"
        </p>
      </div>
      
      <div className="w-full aspect-video md:aspect-[21/9] rounded-xl overflow-hidden shadow-lg border border-elegantBrown/20 mb-12">
        <img 
          src="/projects/ashkara technologies/ChatGPT Image Aug 8, 2026, 10_29_38 PM.png" 
          alt="AshKara Technologies" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="bg-ivory rounded-xl border border-elegantBrown/20 shadow-lg p-8 md:p-12 mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        
        <h3 className="text-3xl font-serif font-bold text-charcoal mb-6 relative z-10">The Genesis</h3>
        <p className="text-lg text-charcoal/80 leading-relaxed mb-8 relative z-10">
          AshKara Technologies was born from a vision to bridge the gap between complex technological capabilities and everyday human needs. It is more than just a company; it is an entrepreneurial journey aimed at crafting intelligent, scalable, and impactful software solutions.
        </p>
        
        <div className="relative z-10 mb-10">
          <a 
            href="/projects/ashkara technologies/case_study.md" 
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-forest text-ivory hover:bg-navy transition-colors rounded font-sans uppercase tracking-widest text-sm font-semibold shadow-md"
          >
            Read Case Study
            <ExternalLink size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <div className="bg-cream/50 p-6 rounded-lg border border-elegantBrown/10">
            <div className="flex items-center gap-3 mb-4 text-forest">
              <Target size={24} />
              <h4 className="font-serif font-bold text-xl text-charcoal">Our Mission</h4>
            </div>
            <p className="text-charcoal/70">
              To empower businesses and individuals by delivering state-of-the-art AI-driven tools and robust web applications that simplify the complex.
            </p>
          </div>

          <div className="bg-cream/50 p-6 rounded-lg border border-elegantBrown/10">
            <div className="flex items-center gap-3 mb-4 text-burgundy">
              <Lightbulb size={24} />
              <h4 className="font-serif font-bold text-xl text-charcoal">Our Vision</h4>
            </div>
            <p className="text-charcoal/70">
              To be at the forefront of technological innovation, where every product we build leaves a lasting, positive impact on society.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-12">
        <h3 className="text-2xl font-serif font-bold text-navy mb-8 text-center">Innovation Areas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col items-center text-center p-6 bg-ivory rounded-lg border border-elegantBrown/20 shadow-sm hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 bg-navy/10 rounded-full flex items-center justify-center text-navy mb-4">
              <Rocket size={32} />
            </div>
            <h4 className="font-serif font-bold text-lg mb-2">Web Ecosystems</h4>
            <p className="text-charcoal/70 text-sm">Building fast, scalable, and secure platforms for the modern web.</p>
          </div>
          
          <div className="flex flex-col items-center text-center p-6 bg-ivory rounded-lg border border-elegantBrown/20 shadow-sm hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 bg-burgundy/10 rounded-full flex items-center justify-center text-burgundy mb-4">
              <Lightbulb size={32} />
            </div>
            <h4 className="font-serif font-bold text-lg mb-2">AI Integration</h4>
            <p className="text-charcoal/70 text-sm">Embedding smart capabilities into everyday applications.</p>
          </div>

          <div className="flex flex-col items-center text-center p-6 bg-ivory rounded-lg border border-elegantBrown/20 shadow-sm hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 bg-forest/10 rounded-full flex items-center justify-center text-forest mb-4">
              <TrendingUp size={32} />
            </div>
            <h4 className="font-serif font-bold text-lg mb-2">Data Analytics</h4>
            <p className="text-charcoal/70 text-sm">Transforming raw data into actionable intelligence.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
