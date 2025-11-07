import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, Code2, ExternalLink, Award, GraduationCap, Briefcase, User, Send, MapPin } from 'lucide-react';
import './App.css';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'projects', 'skills', 'achievements', 'education', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (section) => {
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      alert('Thank you for your message! I will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const projects = [
    {
      title: "ChatApp – Real-Time Chat Application",
      tech: "MERN, RabbitMQ, Redis",
      date: "Aug 2025 – Sept 2025",
      github: "https://github.com/durgeshyadav27",
      points: [
        "Built a chat platform using RabbitMQ microservices for fault-tolerant message delivery and Socket.IO for real-time communication, achieving message latency under 100ms",
        "Added OTP-based authentication with email verification, which reduced spam and fake registrations by nearly 35%",
        "Implemented Redis caching for frequently accessed queries, cutting database load by 40% during peak traffic",
        "Designed a responsive React.js UI with a glassmorphic theme, improving user engagement by about 25%"
      ]
    },
    {
      title: "Insider-jobs – Full-Stack Job Portal",
      tech: "MERN, Clerk, Sentry, Vercel",
      date: "Jun 2025 – Jul 2025",
      github: "https://github.com/durgeshyadav27",
      live: "https://insider-jobs.vercel.app",
      points: [
        "Built a full-stack job portal where job seekers could apply with resumes and recruiters could manage postings in dedicated dashboards",
        "Added Clerk authentication for secure logins and handled resume uploads up to 10MB",
        "Designed recruiter features to post jobs, filter candidates, and update application status, which streamlined the review process",
        "Deployed on Render and connected Sentry for error tracking; optimized MongoDB queries, cutting page load time by about 25%"
      ]
    },
    {
      title: "GenComp – AI Code Generator",
      tech: "React, Tailwind CSS, Gemini API",
      date: "Sept 2025 – Present",
      github: "https://github.com/durgeshyadav27",
      live: "https://gencomp.vercel.app",
      points: [
        "Created an AI-powered tool that generates UI code using the Gemini API, with real-time previews and auto-formatting",
        "Integrated Clerk authentication for login and session handling, supporting over 100 test users",
        "Deployed on Render with a responsive interface, added export and copy-to-clipboard features, and kept uptime at 99.9%"
      ]
    }
  ];

  const achievements = [
    "Achieved a LeetCode rating of 1607 with 300+ solved problems across LeetCode and GeeksforGeeks",
    "Selected as a Finalist (Top 10) in Ideathon 1.0 at PCU, competing against 120+ participants",
    "Ranked in the Top 25 teams at Avaniya 3.0 Hackathon, among 140+ national teams",
    "Secured a Top 30 finish at the IIIT Sri City Healthcare Hackathon by building an AI-powered mental health tool"
  ];

  const skills = {
    "Programming Languages": ["C++", "C", "Python", "JavaScript", "TypeScript"],
    "Frameworks & Libraries": ["React.js", "Node.js", "Express.js", "Tailwind CSS"],
    "Databases": ["MongoDB", "SQL"],
    "Tools & Platforms": ["Git & GitHub", "Postman", "AWS", "RESTful APIs"]
  };

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className={`nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">Durgesh Yadav</div>
          <ul className="nav-links">
            {['home', 'about', 'projects', 'skills', 'achievements', 'education', 'contact'].map((section) => (
              <li key={section}>
                <button
                  onClick={() => scrollToSection(section)}
                  className={activeSection === section ? 'active' : ''}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              </li>
            ))}
          </ul>
          <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        {['home', 'about', 'projects', 'skills', 'achievements', 'education', 'contact'].map((section) => (
          <button
            key={section}
            onClick={() => scrollToSection(section)}
            className={activeSection === section ? 'active' : ''}
          >
            {section.charAt(0).toUpperCase() + section.slice(1)}
          </button>
        ))}
      </div>

      {/* Hero Section */}
      <section id="home" className="section hero">
        <div className="container">
          <h1 className="hero-title">Full-Stack Developer</h1>
          <p className="hero-subtitle">Building scalable web applications with modern technologies</p>
          <p className="hero-description">
            Passionate about creating performant, user-centric applications that solve real-world problems
          </p>
          <div className="hero-buttons">
            <a href="durgesh.yadav23@pcu.edu.in" className="btn btn-primary">
              <Mail size={20} />
              Get In Touch
            </a>
            <a href="https://github.com/durgeshyadav27" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <Github size={20} />
              View GitHub
            </a>
            <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
          <div className="hero-contact">
            <span>
              <Phone size={18} />
              +91 6203350621
            </span>
            <span>
              <MapPin size={18} />
              Pune, Maharashtra
            </span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">
            <User size={32} />
            About Me
          </h2>
          <div className="glass-card">
            <div className="about-content">
              <p>
                I'm a passionate Computer Science student at PCET's Pimpri Chinchwad University with a strong foundation in full-stack development. 
                With a CGPA of 8.75/10, I've been actively building scalable web applications using the MERN stack and exploring cutting-edge technologies 
                like microservices architecture, real-time communication, and AI integration.
              </p>
              <p>
                My expertise lies in creating performant, user-centric applications that solve real-world problems. I've successfully reduced database 
                loads by 40%, improved user engagement by 25%, and maintained 99.9% uptime on production applications. I'm particularly interested in 
                distributed systems, real-time applications, and leveraging AI to enhance user experiences.
              </p>
              <p>
                When I'm not coding, you'll find me solving algorithmic challenges on LeetCode (1607 rating, 300+ problems solved) or competing in 
                hackathons where I've consistently placed in top positions. I'm always eager to learn new technologies and collaborate on innovative projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">
            <Briefcase size={32} />
            Projects
          </h2>
          <div className="projects-grid">
            {projects.map((project, idx) => (
              <div key={idx} className="project-card">
                <div className="project-header">
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-tech">{project.tech}</p>
                    <p className="project-date">{project.date}</p>
                  </div>
                  <div className="project-links">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <Github size={20} />
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                        <ExternalLink size={20} />
                      </a>
                    )}
                  </div>
                </div>
                <ul className="project-points">
                  {project.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="container">
          <h2 className="section-title">
            <Code2 size={32} />
            Technical Skills
          </h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="skill-card">
                <h3 className="skill-category">{category}</h3>
                <div className="skill-tags">
                  {items.map((skill, idx) => (
                    <span key={idx} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="section">
        <div className="container">
          <h2 className="section-title">
            <Award size={32} />
            Honors & Achievements
          </h2>
          <div className="achievements-grid">
            {achievements.map((achievement, idx) => (
              <div key={idx} className="achievement-card">
                <div className="achievement-icon">
                  <Award size={24} />
                </div>
                <p className="achievement-text">{achievement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section">
        <div className="container">
          <h2 className="section-title">
            <GraduationCap size={32} />
            Education
          </h2>
          <div className="education-card">
            <div className="education-header">
              <div>
                <h3 className="education-university">PCET's Pimpri Chinchwad University</h3>
                <p className="education-degree">B.Tech in Computer Science and Engineering</p>
                <p className="education-location">Pune, Maharashtra</p>
              </div>
              <div className="education-stats">
                <p className="education-cgpa">CGPA: 8.75 / 10</p>
                <p className="education-duration">Aug 2023 – Jun 2027</p>
              </div>
            </div>
            <div className="coursework">
              <p className="coursework-title">Relevant Coursework:</p>
              <div className="skill-tags">
                {["DSA", "Operating Systems", "Computer Networks", "DBMS"].map((course, idx) => (
                  <span key={idx} className="skill-tag">
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title">
            <Mail size={32} />
            Get In Touch
          </h2>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <Mail size={24} />
                </div>
                <div className="contact-details">
                  <h4>Email</h4>
                  <p>
                    <a href="durgesh.yadav23@pcu.edu.in">durgesh.yadav23@pcu.edu.in</a>
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={24} />
                </div>
                <div className="contact-details">
                  <h4>Phone</h4>
                  <p>+91 6203350621</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={24} />
                </div>
                <div className="contact-details">
                  <h4>Location</h4>
                  <p>Pune, Maharashtra, India</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <Linkedin size={24} />
                </div>
                <div className="contact-details">
                  <h4>LinkedIn</h4>
                  <p>
                    <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">
                      https://www.linkedin.com/feed/
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Your message here..."
                />
              </div>
              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p className="footer-text">Let's build something amazing together!</p>
        <div className="social-links">
          <a href="durgesh.yadav23@pcu.edu.in" className="social-link" aria-label="Email">
            <Mail size={20} />
          </a>
          <a href="https://github.com/durgeshyadav27" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="https://leetcode.com/u/Manasbiswas" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LeetCode">
            <Code2 size={20} />
          </a>
        </div>
        <p className="copyright">© 2025 Durgesh Yadav. All rights reserved.</p>
      </footer>
    </div>
  );
}