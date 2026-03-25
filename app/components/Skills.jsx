export default function Skills() {
    const skills = [
      "React",
      "Next.js",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind",
      "Node.js",
      "MongoDB",
      "Git",
      "DevOps Basics"
    ];
  
    return (
      <section id="skills" className="py-24 bg-[#020617] text-center">
  
        <h2 className="text-3xl font-bold text-cyan-400 mb-12">
          Skills
        </h2>
  
        <div className="flex flex-wrap justify-center gap-6 px-6">
  
          {skills.map((skill) => (
            <div
              key={skill}
              className="px-6 py-3 bg-[#0f172a] rounded-lg border border-gray-700 hover:border-cyan-400 transition"
            >
              {skill}
            </div>
          ))}
  
        </div>
  
      </section>
    );
  }