export default function Chapter1Journey() {
  const timeline = [
    {
      title: "Beginning of Engineering",
      desc: "The spark that ignited my passion for problem-solving and logical thinking."
    },
    {
      title: "Learning Programming",
      desc: "Diving into the world of algorithms, data structures, and the fundamentals of coding."
    },
    {
      title: "Discovering Web Development",
      desc: "Crafting interfaces and bringing designs to life on the internet."
    },
    {
      title: "Building Real Projects",
      desc: "Applying theory to practice by developing functional applications that solve real problems."
    },
    {
      title: "Exploring Artificial Intelligence",
      desc: "Integrating artificial intelligence to build smarter applications."
    },
    {
      title: "Career Aspirations",
      desc: "Setting goals to become a full-stack engineer leading innovative technological solutions."
    }
  ];

  return (
    <div className="flex flex-col max-w-3xl mx-auto w-full animate-fade-in">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-serif text-navy font-bold border-b-2 border-navy pb-4 mb-4">
          Chapter 1: My Journey
        </h2>
        <p className="text-elegantBrown font-serif italic text-lg">
          "A timeline of curiosity, learning, and growth."
        </p>
      </div>
      
      <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-navy before:via-elegantBrown/50 before:to-transparent pt-4">
        
        {timeline.map((item, idx) => (
          <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
            <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-cream bg-navy text-ivory shadow-lg shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transform group-hover:scale-110 transition-transform">
              <span className="font-serif text-sm md:text-base font-bold">{idx + 1}</span>
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 rounded-lg bg-ivory shadow-md border-l-4 border-burgundy hover:shadow-lg hover:-translate-y-1 transition-all">
              <h3 className="font-bold text-burgundy text-xl mb-2 font-serif">{item.title}</h3>
              <p className="text-charcoal/80 leading-relaxed font-sans">{item.desc}</p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
