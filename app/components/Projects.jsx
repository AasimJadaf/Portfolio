export default function Projects() {

    const projects = [
      {
        title: "To-Do App",
        desc: "Task manager with filtering and priority sorting.",
      },
      {
        title: "DSA Quiz App",
        desc: "Interactive quiz platform built using React.",
      },
      {
        title: "AI Secure DevOps",
        desc: "AI powered security scanner for code before deployment.",
      },
    ];
  
    return (
      <section id="projects" className="py-24 px-10">
  
        <h2 className="text-3xl font-bold text-cyan-400 text-center mb-16">
          Projects
        </h2>
  
        <div className="grid md:grid-cols-3 gap-10">
  
          {projects.map((project) => (
  
            <div
              key={project.title}
              className="p-6 bg-[#020617] rounded-xl border border-gray-700 hover:border-cyan-400 transition"
            >
              <h3 className="text-xl font-bold mb-4">
                {project.title}
              </h3>
  
              <p className="text-gray-400">
                {project.desc}
              </p>
  
            </div>
  
          ))}
  
        </div>
  
      </section>
    );
  }