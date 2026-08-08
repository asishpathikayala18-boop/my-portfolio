import { Award, ExternalLink } from 'lucide-react';

export default function Chapter3Certifications() {
  const certs = [
    { title: "Python Fullstack Developer", file: "/certifications/python fullstack developer.pdf" },
    { title: "Web Fullstack Developer", file: "/certifications/web fullstack developer.pdf" },
    { title: "AWS Course Completion", file: "/certifications/aws course completion.pdf" },
    { title: "Python Course Completion", file: "/certifications/Python_-_Course_Completion_Certificate.pdf" },
    { title: "BrainC Bootcamp", file: "/certifications/brainc bootcamo certificate.pdf" },
    { title: "edX Web Development", file: "/certifications/edx web devlopment.pdf" }
  ];

  return (
    <div className="flex flex-col max-w-4xl mx-auto w-full animate-fade-in">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-serif text-navy font-bold border-b-2 border-navy pb-4 mb-4">
          Chapter 3: Certifications
        </h2>
        <p className="text-elegantBrown font-serif italic text-lg">
          "Continuous learning is the minimum requirement for success in any field."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certs.map((cert, index) => (
          <a 
            key={index}
            href={cert.file} 
            target="_blank" 
            rel="noreferrer"
            className="group flex flex-col bg-ivory border border-elegantBrown/20 rounded-lg p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-burgundy/10 rounded-full text-burgundy group-hover:bg-burgundy group-hover:text-ivory transition-colors">
                <Award size={28} />
              </div>
              <ExternalLink size={20} className="text-charcoal/30 group-hover:text-navy transition-colors" />
            </div>
            
            <h3 className="font-serif font-bold text-xl text-charcoal group-hover:text-navy transition-colors mb-2">
              {cert.title}
            </h3>
            <p className="text-sm font-sans tracking-wide text-charcoal/60 uppercase mt-auto">
              Official Record
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
