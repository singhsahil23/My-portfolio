import "./App.css";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

function Navbar() {
  return (
    <nav className="nav">
      <h2>Sahil</h2>
      <div>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero">
      <h1>Hi, I'm Sahil 👋</h1>
      <p>Frontend Developer | React.js</p>
      <a href="#projects" className="btn">View My Work</a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <h2>About Me</h2>
      <p>
        I'm a passionate React developer who loves building modern web apps.
      </p>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skills">
        <span>React</span>
        <span>JavaScript</span>
        <span>HTML</span>
        <span>CSS</span>
        <span>Git</span>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="projects">
        <div className="card">
          <h3>Portfolio Website</h3>
          <p>Personal portfolio built in React.</p>
        </div>
        <div className="card">
          <h3>Todo App</h3>
          <p>CRUD app using React hooks.</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <h2>Contact</h2>
      <p>Email: sahil@email.com</p>
      <p>LinkedIn | GitHub</p>
    </section>
  );
}
