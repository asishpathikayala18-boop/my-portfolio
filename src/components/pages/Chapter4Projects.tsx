import { useState } from 'react';
import { ExternalLink, Image as ImageIcon, X } from 'lucide-react';

export default function Chapter4Projects() {
  const [activeGallery, setActiveGallery] = useState<string | null>(null);

  const fisScreenshots = {
    user: [
      "/projects/Financial Intelligence System/screenshots/user credintials/dashboard (2).png",
      "/projects/Financial Intelligence System/screenshots/user credintials/analytics.png",
      "/projects/Financial Intelligence System/screenshots/user credintials/finacial chatbot.png",
      "/projects/Financial Intelligence System/screenshots/user credintials/loan &EMI.png",
      "/projects/Financial Intelligence System/screenshots/user credintials/setting.png",
      "/projects/Financial Intelligence System/screenshots/user credintials/transcations.png",
      "/projects/Financial Intelligence System/screenshots/user credintials/user login dashboard.png",
    ],
    admin: [
      "/projects/Financial Intelligence System/screenshots/admin credintials/admin dashboard.png",
      "/projects/Financial Intelligence System/screenshots/admin credintials/admin login.png",
      "/projects/Financial Intelligence System/screenshots/admin credintials/admin settings.png",
      "/projects/Financial Intelligence System/screenshots/admin credintials/audit trail.png",
      "/projects/Financial Intelligence System/screenshots/admin credintials/backup & restore.png",
      "/projects/Financial Intelligence System/screenshots/admin credintials/system reports.png",
      "/projects/Financial Intelligence System/screenshots/admin credintials/transaction monitor.png",
      "/projects/Financial Intelligence System/screenshots/admin credintials/user managemnt.png",
      "/projects/Financial Intelligence System/screenshots/admin credintials/activiy logs.png",
    ]
  };

  const projects = [
    {
      id: "fis",
      title: "Financial Intelligence System",
      description: "A comprehensive platform leveraging AI to provide financial insights, analyze market trends, and assist users in making informed investment decisions. Features an intuitive dashboard and real-time data processing.",
      technologies: ["React", "Python", "AI", "Financial Data APIs"],
      image: "/projects/Financial Intelligence System/screenshots/user credintials/user login dashboard.png",
      caseStudy: "/projects/Financial Intelligence System/financial-intelligence-system-case-study.md",
      hasGallery: true,
      liveLink: "https://financial-intelligence-system-with.onrender.com"
    },
    {
      id: "resume-analyzer",
      title: "AI Resume Analyzer",
      description: "An intelligent tool that analyzes resumes against job descriptions, providing actionable feedback, ATS scoring, and recommendations to help candidates improve their chances of landing interviews.",
      technologies: ["React", "Node.js", "OpenAI", "NLP"],
      image: "/projects/Ai Resume Analyzer/ChatGPT Image Aug 8, 2026, 10_21_06 PM.png",
      caseStudy: "/projects/Ai Resume Analyzer/ai-resume-analyzer-job-matcher-case-study.md",
      hasGallery: false
    }
  ];

  return (
    <div className="flex flex-col max-w-5xl mx-auto w-full animate-fade-in relative">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-serif text-navy font-bold border-b-2 border-navy pb-4 mb-4">
          Chapter 4: Featured Projects
        </h2>
        <p className="text-elegantBrown font-serif italic text-lg">
          "Ideas transformed into functional, elegant solutions."
        </p>
      </div>

      <div className="space-y-16">
        {projects.map((project) => (
          <div key={project.id} className="flex flex-col lg:flex-row gap-8 items-center bg-ivory rounded-xl border border-elegantBrown/20 shadow-sm p-6 lg:p-8 hover:shadow-lg transition-shadow">
            
            <div className="w-full lg:w-1/2 aspect-video bg-cream rounded-lg overflow-hidden border border-elegantBrown/10 shadow-inner group">
              {project.image ? (
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement?.classList.add('flex', 'items-center', 'justify-center');
                    e.currentTarget.parentElement!.innerHTML = '<span class="font-serif italic text-charcoal/50">Image unavailable</span>';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="font-serif italic text-charcoal/50">Image unavailable</span>
                </div>
              )}
            </div>

            <div className="w-full lg:w-1/2 flex flex-col h-full">
              <h3 className="text-3xl font-serif font-bold text-burgundy mb-4">{project.title}</h3>
              <p className="text-charcoal/80 mb-6 text-lg leading-relaxed">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="px-3 py-1 bg-navy/10 text-navy text-xs uppercase tracking-wider font-semibold rounded">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-4">
                <a 
                  href={project.caseStudy} 
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-forest text-ivory hover:bg-navy transition-colors rounded font-sans uppercase tracking-widest text-sm font-semibold shadow-md"
                >
                  Read Case Study
                  <ExternalLink size={16} />
                </a>

                {project.liveLink && (
                  <a 
                    href={project.liveLink} 
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-6 py-3 border-2 border-navy text-navy hover:bg-navy hover:text-ivory transition-colors rounded font-sans uppercase tracking-widest text-sm font-semibold"
                  >
                    View Live
                    <ExternalLink size={16} />
                  </a>
                )}
                
                {project.hasGallery && (
                  <button 
                    onClick={() => setActiveGallery(project.id)}
                    className="flex items-center gap-2 px-6 py-3 border-2 border-forest text-forest hover:bg-forest hover:text-ivory transition-colors rounded font-sans uppercase tracking-widest text-sm font-semibold"
                  >
                    View Gallery
                    <ImageIcon size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Gallery Modal */}
      {activeGallery === 'fis' && (
        <div className="fixed inset-0 z-[100] bg-charcoal/95 flex flex-col overflow-y-auto p-4 sm:p-8">
          <div className="flex justify-between items-center mb-8 sticky top-0 bg-charcoal/95 py-4 z-10 border-b border-white/10">
            <h3 className="text-3xl font-serif text-ivory">Financial Intelligence System Gallery</h3>
            <button 
              onClick={() => setActiveGallery(null)}
              className="p-2 text-ivory hover:text-gold transition-colors"
            >
              <X size={32} />
            </button>
          </div>
          
          <div className="max-w-6xl mx-auto w-full">
            <h4 className="text-2xl font-serif text-gold mb-6 border-b border-gold/30 pb-2">User Interface</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {fisScreenshots.user.map((src, idx) => (
                <div key={`user-${idx}`} className="rounded-lg overflow-hidden border border-white/20 shadow-xl">
                  <img src={src} alt="User Dashboard Screenshot" className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>

            <h4 className="text-2xl font-serif text-gold mb-6 border-b border-gold/30 pb-2">Admin Interface</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-12">
              {fisScreenshots.admin.map((src, idx) => (
                <div key={`admin-${idx}`} className="rounded-lg overflow-hidden border border-white/20 shadow-xl">
                  <img src={src} alt="Admin Dashboard Screenshot" className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
