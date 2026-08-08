import { Compass, Cpu, Layers, Briefcase } from 'lucide-react';

export default function FinalChapterVision() {
  const visions = [
    {
      title: "Software Engineering",
      icon: <Layers size={24} />,
      desc: "To engineer robust, scalable, and maintainable systems that serve as the backbone for modern digital infrastructure."
    },
    {
      title: "Full Stack Development",
      icon: <Briefcase size={24} />,
      desc: "To master the complete lifecycle of product development, ensuring seamless user experiences from the database to the browser."
    },
    {
      title: "Artificial Intelligence",
      icon: <Cpu size={24} />,
      desc: "To harness the power of AI to create predictive, intelligent, and highly personalized applications that solve real-world problems."
    },
    {
      title: "Entrepreneurship",
      icon: <Compass size={24} />,
      desc: "To grow AshKara Technologies into a hub of innovation, leading a team of passionate developers towards a shared vision."
    }
  ];

  return (
    <div className="flex flex-col max-w-4xl mx-auto w-full animate-fade-in">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-serif text-navy font-bold border-b-2 border-navy pb-4 mb-4">
          Final Chapter: Future Vision
        </h2>
        <p className="text-elegantBrown font-serif italic text-lg">
          "The horizon is not a limit, but an invitation."
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-elegantBrown/20 hidden md:block"></div>
        
        <div className="space-y-12">
          {visions.map((vision, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <div className={`w-full md:w-1/2 flex ${idx % 2 === 1 ? 'md:justify-start' : 'md:justify-end'}`}>
                <div className="bg-ivory p-6 rounded-lg border border-elegantBrown/20 shadow-md max-w-md w-full hover:-translate-y-1 transition-transform relative">
                  {/* Connector dot */}
                  <div className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-burgundy border-4 border-cream hidden md:block ${idx % 2 === 1 ? '-left-10' : '-right-10'}`}></div>
                  
                  <div className="flex items-center gap-3 mb-3 text-navy border-b border-elegantBrown/10 pb-3">
                    {vision.icon}
                    <h3 className="font-serif font-bold text-xl">{vision.title}</h3>
                  </div>
                  <p className="text-charcoal/80 leading-relaxed font-sans text-sm md:text-base">
                    {vision.desc}
                  </p>
                </div>
              </div>
              <div className="hidden md:block w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
