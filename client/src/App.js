import { useEffect, useState } from 'react';
import { FaMoon, FaSun, FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

const skills = [
  'Java', 'C', 'C++', 'Python', 'HTML', 'CSS', 'JavaScript', 'React', 'Machine Learning', 'Generative AI',
];

const projects = [
  {
    title: 'Smart Campus Assistant',
    description: 'A web app for student resource planning and campus event tracking.',
    tech: ['React', 'Node.js', 'Express'],
    link: '#',
  },
  {
    title: 'Code Performance Dashboard',
    description: 'Realtime analytics dashboard for student coding practice and evaluation.',
    tech: ['React', 'Chart.js', 'Python'],
    link: '#',
  },
  {
    title: 'AI Study Buddy',
    description: 'A generative AI-powered assistant for syllabus breakdown and exam prep.',
    tech: ['React', 'Machine Learning', 'Node.js'],
    link: '#',
  },
];

const certifications = [
  'Data Structures and Algorithms',
  'Machine Learning Foundations',
  'Full-Stack Web Development',
  'Generative AI Fundamentals',
];

function App() {
  const [theme, setTheme] = useState('dark');
  const [status, setStatus] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const handleNavClick = id => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async event => {
    event.preventDefault();
    setStatus('Sending message...');
    const formData = new FormData(event.target);
    const body = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    setStatus(data.status === 'success' ? 'Message sent successfully!' : 'Unable to send message at this time.');
    if (data.status === 'success') event.target.reset();
  };

  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="brand">Karthik Pavan Kumar</div>
        <nav className="nav-links">
          {sections.map(section => (
            <button key={section.id} onClick={() => handleNavClick(section.id)}>{section.label}</button>
          ))}
        </nav>
        <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <FaSun /> : <FaMoon />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Computer Science Student</p>
            <h1>Hi, I'm Karthik.</h1>
            <p>I build modern web apps with React, AI, and data-driven interfaces.</p>
            <div className="hero-actions">
              <button onClick={() => handleNavClick('projects')}>See Projects</button>
              <button className="secondary" onClick={() => handleNavClick('contact')}>Contact Me</button>
            </div>
          </div>
          <div className="hero-image">
            <div className="avatar">KP</div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-header">
            <h2>About Me</h2>
            <p>I’m a Computer Science student passionate about web development, machine learning, and generative AI. I enjoy turning concepts into polished digital experiences.</p>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-header">
            <h2>Skills</h2>
            <p>Languages, frameworks, and technologies I use regularly.</p>
          </div>
          <div className="skill-grid">
            {skills.map(skill => (
              <div key={skill} className="skill-pill">{skill}</div>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-header">
            <h2>Education</h2>
            <p>Academic background with school, intermediate, and undergraduate details.</p>
          </div>
          <div className="education-grid">
            <div className="education-card">
              <h3>10th Details</h3>
              <p><strong>School:</strong> dreamz high school</p>
              <p><strong>Marks:</strong> 93%</p>
              <p><strong>Passout:</strong> 2022</p>
            </div>
            <div className="education-card">
              <h3>Intermediate (12th) Details</h3>
              <p><strong>Institute:</strong> dreamz junior college</p>
              <p><strong>Percentage:</strong> 89%</p>
              <p><strong>Passout:</strong> 2024</p>
            </div>
            <div className="education-card">
              <h3>UG Details</h3>
              <p><strong>Institute:</strong> K L University</p>
              <p><strong>Course:</strong> B.Tech</p>
              <p><strong>Branch:</strong> Computer Science and Engineering (CSE)</p>
              <p><strong>State:</strong> Andhra Pradesh</p>
              <p><strong>Started:</strong> 2024</p>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-header">
            <h2>Projects</h2>
            <p>Recent work that highlights my full-stack and AI-focused skills.</p>
          </div>
          <div className="project-grid">
            {projects.map(project => (
              <div key={project.title} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">{project.tech.join(' · ')}</div>
                <a href={project.link}>Learn more</a>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="certifications">
          <div className="section-header">
            <h2>Certifications</h2>
            <p>Recognized programs and coursework I’ve completed.</p>
          </div>
          <div className="cert-grid">
            {certifications.map(cert => (
              <div key={cert} className="cert-card">{cert}</div>
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <div className="section-header">
            <h2>Contact</h2>
            <p>Send a message to discuss projects, internships, or collaboration.</p>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Name</label>
            <input type="text" name="name" required />
            <label>Email</label>
            <input type="email" name="email" required />
            <label>Message</label>
            <textarea name="message" rows="5" required />
            <button type="submit">Send Message</button>
            <p className="form-status">{status}</p>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div>© 2026 Karthik Pavan Kumar</div>
        <div className="social-links">
          <a href="#"><FaGithub /></a>
          <a href="#"><FaLinkedin /></a>
          <a href="#"><FaInstagram /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
