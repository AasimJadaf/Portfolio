export default function Hero() {
    return (
      <section className="text-center py-32 px-6">
  
        <h1 className="text-5xl font-bold">
          Hi, I'm <span className="text-cyan-400">Aasim</span>
        </h1>
  
        <p className="text-gray-400 mt-6 text-lg max-w-xl mx-auto">
          Frontend Developer specializing in React, Next.js and modern web technologies.
          Passionate about building scalable applications and exploring DevOps.
        </p>
  
        <div className="mt-10 flex justify-center gap-6">
  
          <a
            href="https://github.com/yourgithub"
            className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg"
          >
            GitHub
          </a>
  
          <a
            href="#projects"
            className="px-6 py-3 border border-cyan-400 hover:bg-cyan-400 hover:text-black rounded-lg"
          >
            View Projects
          </a>
  
        </div>
  
      </section>
    );
  }