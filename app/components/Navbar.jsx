export default function Navbar() {
    return (
      <nav className="flex justify-between items-center px-10 py-6 bg-[#020617] sticky top-0 z-50">
  
        <h1 className="text-xl font-bold text-cyan-400">
          Aasim.dev
        </h1>
  
        <div className="flex gap-8 text-gray-300">
          <a href="#about" className="hover:text-cyan-400">About</a>
          <a href="#skills" className="hover:text-cyan-400">Skills</a>
          <a href="#projects" className="hover:text-cyan-400">Projects</a>
          <a href="#contact" className="hover:text-cyan-400">Contact</a>
        </div>
  
      </nav>
    );
  }