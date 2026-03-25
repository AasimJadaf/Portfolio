import "./style.css";


export default function Home() {
  return (
    <main>

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">Aasim Potfolio</h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>


      {/* HERO */}
      <section className="hero">

        <h1>
          Hi, I'm <span>Aasim</span>
        </h1>

        <p>
        I’m a pre-final year Computer Science student passionate about building real-world software and automating deployments.

I enjoy working across the full stack — from designing responsive React frontends to building scalable Node.js backends and deploying applications using Docker, Jenkins, and AWS.
        </p>

        <div className="buttons">
          <a href="https://github.com/AasimJadaf" target="_blank">GitHub</a>
          <a href="#projects">View Projects</a>
        </div>

      </section>


      {/* ABOUT */}
      <section id="about" className="about">

        <h2>About Me</h2>

        <p>
          I am a Computer Science student passionate about building full stack
          web applications. I enjoy working with modern technologies like
          React, Next.js and Node.js. I also explore DevOps and AI-powered
          development tools.
        </p>

      </section>


      {/* SKILLS */}
      <section id="skills" className="skills">

        <h2>Skills</h2>

        <div className="skill-list">

          <span>React</span>
          <span>Next.js</span>
          <span>JavaScript</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>Node.js</span>
          <span>MongoDB</span>
          <span>Git</span>
          <span>Docker</span>
          <span>AWS</span>
          <span>CI/CD</span>

        </div>

      </section>


      {/* PROJECTS */}
      <section id="projects" className="projects">

        <h2>Featured Projects</h2>

        <div className="project-grid">

        <div className="card">
      <h3>University Map Navigator</h3>
      <p>Interactive campus navigation system helping students find departments and facilities.</p>

      <div className="project-links">
        <a href="https://github.com/AasimJadaf/UniversityMapNavigator" target="_blank">GitHub</a>
      </div>
    </div>

          <div className="card">
            <h3>DSA Quiz App</h3>
            <p>
              Interactive quiz platform built with React and modern UI.
            </p>
            <div className="project-links">
        <a href="https://github.com/AasimJadaf/DSA-Quizz-App" target="_blank">GitHub</a>
      </div>
          </div>

          <div className="card">
            <h3>CGPA-Calculator-with-Graphs</h3>
            <p>
            Simple and user-friendly application designed to help students calculate their Cumulative Grade Point Average (CGPA) efficiently and accurately
            </p>
            <div className="project-links">
        <a href="https://github.com/AasimJadaf/CGPA-Calculator-with-Graphs-Project" target="_blank">GitHub</a>
      </div>
          </div>

          <div className="card">
      <h3>Community Job Board</h3>
      <p>Platform connecting daily wage workers with local employers.</p>

      <div className="project-links">
        <a href="https://github.com/AasimJadaf/JobPortal-App1" target="_blank">GitHub</a>
      </div>
    </div>

    <div className="card">
      <h3>Ai Recruiter Platform</h3>
      <p>Platform where ai hepls shortlisting candidates without uploading resume by candidate</p>
      <div className="project-links">
        <a href="https://github.com/AasimJadaf/Ai-recruiter-platform" target="_blank">GitHub</a>
      </div>
    </div>

    <div className="card">
      <h3>Automated Deployment Tool</h3>
      <p>An automated tool where deployemnt can w=be done wir=th just one click</p>
      <div className="projects-links">
        <a href="https://github.com/AasimJadaf/Automated_Deployment_Tool" target="_blank">Github</a>
      </div>
    </div>
        </div>

      
      </section>


      {/* CONTACT */}
      <section id="contact" className="contact">

        <h2>Contact</h2>

        <p>Email: jadaf2016@gmail.com</p>
        <p>GitHub: https://github.com/AasimJadaf</p>
        <p>LinkedIn: https://www.linkedin.com/in/aasim-jadaf-ba8630311/</p>

      </section>


      {/* FOOTER */}
      <footer className="footer">
        © 2026 Aasim | Built with Next.js
      </footer>

    </main>
  );
}