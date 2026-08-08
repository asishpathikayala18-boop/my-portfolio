import { Code2, Database, Layout, Server, Settings, Terminal } from 'lucide-react';

export default function Chapter2Skills() {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Code2 size={24} />,
      skills: ["Python", "JavaScript", "TypeScript", "Java", "C++"]
    },
    {
      title: "Frontend",
      icon: <Layout size={24} />,
      skills: ["React", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"]
    },
    {
      title: "Backend",
      icon: <Server size={24} />,
      skills: ["Node.js", "Express", "Django", "Flask"]
    },
    {
      title: "Database",
      icon: <Database size={24} />,
      skills: ["MongoDB", "PostgreSQL", "MySQL", "Firebase"]
    },
    {
      title: "AI & Analytics",
      icon: <Terminal size={24} />,
      skills: ["Machine Learning", "Data Analysis", "Prompt Engineering", "OpenAI APIs"]
    },
    {
      title: "Tools & DevOps",
      icon: <Settings size={24} />,
      skills: ["Git", "Docker", "AWS", "Vercel"]
    }
  ];

  return (
    <div className="flex flex-col max-w-4xl mx-auto w-full animate-fade-in">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-serif text-navy font-bold border-b-2 border-navy pb-4 mb-4">
          Chapter 2: Skills & Expertise
        </h2>
        <p className="text-elegantBrown font-serif italic text-lg">
          "The tools of the trade, mastered through practice and passion."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((category, index) => (
          <div key={index} className="bg-ivory border border-elegantBrown/20 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-6 border-b border-elegantBrown/10 pb-4">
              <div className="text-navy bg-cream p-2 rounded-md shadow-inner border border-elegantBrown/10">
                {category.icon}
              </div>
              <h3 className="font-serif font-bold text-2xl text-burgundy">
                {category.title}
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx}
                  className="px-4 py-2 bg-cream text-charcoal font-sans text-sm tracking-wide font-medium rounded-full border border-elegantBrown/20 hover:bg-forest hover:text-ivory hover:border-forest transition-colors cursor-default shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
