import { FaEnvelope, FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa";
export default function App() {
  return (
    <div>

      {/* NAVBAR */}
      <header className="navbar">
        <h2 className="logo">
          Dev<span>Portfolio</span>
        </h2>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        
       <a href="/Ats Friendly Resume Parimaladevi.pdf" download className="btn">
  Download Resume
</a>
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <div>
          <h1>
            Hi, I'm <span>Parimaladevi</span>
          </h1>

          <p>
            Full Stack Web Developer 
          </p>

          <a href="#projects" className="btn">
            View Projects
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          Motivated and detail-oriented Computer Science Engineering student with strong knowledge in Python,SQL, Web Development, and Full Stack Development. Passionate about developing real-time applications and learning emerging technologies. Skilled in problem-solving, teamwork, and communication with hands-on experience through projects and internships. Seeking an opportunity to apply technical skills and contribute effectively to organizational growth.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="grid">
          <div className="card">HTML</div>
          <div className="card">CSS</div>
          <div className="card">JavaScript</div>
          <div className="card">React</div>
          <div className="card">Python</div>
          <div className="card">MongoDB</div>
          <div className="card">SQL</div>
          <div className="card">Java</div>
          
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="grid">
          <div className="project-card">
  <h3>Student Management System</h3>
  

  <a
    href="https://github.com/Parimaladevi-A/Student-management-system-using-python-"
    target="_blank"
    className="btn"
  >
    GitHub
  </a>
</div>

<div className="project-card">
  <h3>Expense Tracker</h3>
 

  <a
    href="https://github.com/Parimaladevi-A/expense_tracker"
    target="_blank"
    className="btn"
  >
    GitHub
  </a>
  </div>
  <div className="project-card">
      <h3>Odin Recipes</h3>
      

      <a
        href="https://github.com/Parimaladevi-A/odin-recipes"
        target="_blank"
        className="btn"
      >
        GitHub
      </a>
    </div>

    {/* 4 */}
    <div className="project-card">
      <h3>Quiz App</h3>
    

      <a
        href="https://github.com/Parimaladevi-A/Quiz-app-Mobile-app-development"
        target="_blank"
        className="btn"
      >
        GitHub
      </a>
    </div>
     {/* 5 */}
    <div className="project-card">
      <h3>Personal Portfolio</h3>
    

      <a
        href="https://github.com/Parimaladevi-A/personal-portfolio"
        target="_blank"
        className="btn"
      >
        GitHub
      </a>
    </div>
          
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Contact</h2>
        <div className="grid">

    {/* EMAIL */}
    <div className="card">
      <FaEnvelope size={30} color="#00e5ff" />
      <h3>Email</h3>
      <a href="mailto:parimaladevi898@gmail.com">
       Drop me a mail anytime
      </a>
    </div>

    {/* WHATSAPP */}
    <div className="card">
      <FaWhatsapp size={30} color="#00e5ff" />
      <h3>WhatsApp</h3>
      <a href="https://wa.me/919790624863" target="_blank">
        Chat with me instantly
      </a>
    </div>

    {/* LINKEDIN */}
    <div className="card">
      <FaLinkedin size={30} color="#00e5ff" />
      <h3>LinkedIn</h3>
      <a href="https://www.linkedin.com/in/parimaladevi-a-396546299/" target="_blank">
        Let’s connect professionally
      </a>
    </div>

    {/* GITHUB */}
    <div className="card">
      <FaGithub size={30} color="#00e5ff" />
      <h3>GitHub</h3>
      <a href="https://github.com/Parimaladevi-A" target="_blank">
      Explore my projects
      </a>
    </div>

     </div>      
       
       
      </section>

      <footer>
        © 2026 My Portfolio
      </footer>

    </div>
  );
  }