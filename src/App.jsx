import React, { useState, useEffect, useRef } from 'react';
import { 
  FaAws, FaDocker, FaPython, FaReact, FaGithub, FaLinkedin, 
  FaCloud, FaServer, FaNetworkWired, FaLaptopCode, FaMapMarkerAlt, FaGraduationCap, FaBriefcase
} from 'react-icons/fa';
import { 
  SiCloudflare, SiKubernetes, SiTensorflow, SiLeetcode, SiCodechef, SiBehance, SiLinux
} from 'react-icons/si';
import './App.css';

// Hook for Scroll Reveal
const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    if (domRef.current) observer.observe(domRef.current);
    return () => observer && observer.disconnect();
  }, []);

  return [domRef, isVisible];
};

const AnimatedSection = ({ children, className }) => {
  const [domRef, isVisible] = useScrollAnimation();
  return (
    <div ref={domRef} className={`${className} ${isVisible ? 'is-visible' : ''}`}>
      {children}
    </div>
  );
};

const Portfolio = () => {
  return (
    <div className="app-container">
      
      {/* === MATRIX / DATA CENTER EFFECTS === */}
      <div className="scanline"></div>
      <div className="grid-overlay"></div>

      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-logo">
          <span className="logo-bracket">[</span> HP_CLOUD <span className="logo-bracket">]</span>
          <span className="nav-status">SYSTEM ONLINE</span>
        </div>
        <div className="nav-links">
          <a href="#about">/about</a>
          <a href="#skills">/modules</a>
          <a href="#projects">/instances</a>
          <a href="#experience">/logs</a>
          <a href="#connect">/connect</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-content">
          {/* Rotating Core SVG */}
          <div className="core-wrapper">
            <svg className="core-svg" viewBox="0 0 200 200">
              <polygon points="100,10 190,55 190,145 100,190 10,145 10,55" fill="none" stroke="rgba(0, 255, 157, 0.3)" strokeWidth="2" />
              <polygon points="100,30 170,65 170,135 100,170 30,135 30,65" fill="none" stroke="rgba(0, 212, 255, 0.5)" strokeWidth="2" className="reverse-spin" />
              <polygon points="100,50 150,75 150,125 100,150 50,125 50,75" fill="none" stroke="rgba(0, 255, 157, 0.8)" strokeWidth="2" />
              <circle cx="100" cy="100" r="15" fill="rgba(0, 255, 157, 0.1)" stroke="#00ff9d" strokeWidth="2" />
            </svg>
            <div className="core-center"><FaCloud /></div>
          </div>

          <h1 className="hero-name">Hema Pradhisha Balasubramanian</h1>
          <h2 className="hero-title">&gt; Aspiring Cloud Engineer</h2>
          <p className="hero-desc">
            I put apps in shipping containers (Docker), build castles in the sky (AWS), and speak fluent Penguin (Linux). I also train AI to play hide-and-seek with network bugs. Passionate about building things that don't break—but if they do, breaking them in new and exciting ways
          </p>
          
          <div className="hero-links">
            <a href="https://linkedin.com/in/hemapradhisha" target="_blank" rel="noreferrer" className="btn-primary">
              <FaLinkedin /> Establish Connection
            </a>
            <a href="https://github.com/HemaPradhishaBalasubramanian" target="_blank" rel="noreferrer" className="btn-secondary">
              <FaGithub /> View Repositories
            </a>
          </div>
        </div>
      </header>

      {/* 01. About Section (System Info) */}
      <AnimatedSection className="section-wrapper">
        <section id="about" className="container">
          <div className="section-header">
            <span className="header-tag">01</span>
            <h3 className="section-title">SYSTEM_INFO</h3>
            <div className="header-line"></div>
          </div>
          <div className="about-grid">
            <div className="server-blade about-text">
              <div className="blade-led"></div>
              <p>
                Aspiring Cloud Engineer with a strong foundation in Cloud Computing, Networking, and AI/ML capabilities. 
                Proficient in AWS core services, Docker, Linux administration, and network troubleshooting (TCP/IP, DNS, HTTP). 
                Author of a published research paper on network anomaly detection using machine learning. 
                Seeking a Cloud Support, Cloud Operations, or Cloud Administration role.
              </p>
            </div>
            <div className="server-blade stats-card">
              <div className="blade-led"></div>
              <div className="stat-item">
                <FaMapMarkerAlt className="stat-icon" />
                <div>
                  <h4>LOCATION</h4>
                  <p>Thoothukudi, Tamil Nadu</p>
                </div>
              </div>
              <div className="stat-item">
                <FaGraduationCap className="stat-icon" />
                <div>
                  <h4>EDUCATION</h4>
                  <p>B.E. CSE (2023 - 2027)</p>
                </div>
              </div>
              <div className="stat-item">
                <FaBriefcase className="stat-icon" />
                <div>
                  <h4>FOCUS</h4>
                  <p>Cloud Ops & DevOps</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* 02. Skills Section (Modules) */}
      <AnimatedSection className="section-wrapper">
        <section id="skills" className="container">
          <div className="section-header">
            <span className="header-tag">02</span>
            <h3 className="section-title">ACTIVE_MODULES</h3>
            <div className="header-line"></div>
          </div>
          <div className="skills-grid">
            <div className="server-blade skill-card">
              <div className="blade-led active"></div>
              <FaAws className="skill-icon" />
              <h4>Cloud Platforms</h4>
              <p>AWS (EC2, S3, IAM, VPC, Lambda), Azure, GCP Basics, Firebase</p>
            </div>
            <div className="server-blade skill-card">
              <div className="blade-led active"></div>
              <FaDocker className="skill-icon" />
              <h4>DevOps & Automation</h4>
              <p>Docker, Linux Admin, CI/CD, Git/GitHub, Netlify Deployment</p>
            </div>
            <div className="server-blade skill-card">
              <div className="blade-led active"></div>
              <SiCloudflare className="skill-icon" />
              <h4>Networking & Security</h4>
              <p>TCP/IP, DNS, HTTP, Wireshark, Nmap, IAM Policies</p>
            </div>
            <div className="server-blade skill-card">
              <div className="blade-led active"></div>
              <FaPython className="skill-icon" />
              <h4>Programming & Tools</h4>
              <p>Python, SQL, Java, Bash, React.js, FastAPI, OpenCV</p>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* 03. Projects Section (Instances) */}
      <AnimatedSection className="section-wrapper">
        <section id="projects" className="container">
          <div className="section-header">
            <span className="header-tag">03</span>
            <h3 className="section-title">DEPLOYED_INSTANCES</h3>
            <div className="header-line"></div>
          </div>
          <div className="projects-grid">
            <div className="server-blade project-card">
              <div className="project-header">
                <SiKubernetes className="proj-icon" />
                <h4>AI Network Troubleshooting Assistant</h4>
              </div>
              <p className="tech-stack">React.js • FastAPI • LangChain • Docker</p>
              <p>Architected a full-stack network diagnostic tool using LLMs with a RAG pipeline. Containerized the application using Docker for consistent deployment.</p>
            </div>

            <div className="server-blade project-card">
              <div className="project-header">
                <SiTensorflow className="proj-icon" />
                <h4>Forensic Data Analytics (Published)</h4>
              </div>
              <p className="tech-stack">Python • TensorFlow • Wireshark • Nmap</p>
              <p>Engineered an ML-driven intrusion detection framework. Investigated packet-level network behavior using Wireshark to uncover anomalous traffic flows.</p>
            </div>

            <div className="server-blade project-card">
              <div className="project-header">
                <FaReact className="proj-icon" />
                <h4>To-Do List Web App</h4>
              </div>
              <p className="tech-stack">HTML • CSS • JavaScript • Firebase</p>
              <p>Developed a task management app with CRUD functionality. Integrated Firebase Firestore for real-time NoSQL cloud data storage and deployed via Firebase Hosting.</p>
            </div>

            <div className="server-blade project-card">
              <div className="project-header">
                <FaPython className="proj-icon" />
                <h4>Eye Blink Controlled Video Player</h4>
              </div>
              <p className="tech-stack">Python • OpenCV • Dlib • NumPy</p>
              <p>Built a hands-free video player using computer vision. Utilized facial landmark detection to calculate Eye Aspect Ratio (EAR) for distinguishing voluntary blinks.</p>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* 04. Experience Section (Logs) */}
      <AnimatedSection className="section-wrapper">
        <section id="experience" className="container">
          <div className="section-header">
            <span className="header-tag">04</span>
            <h3 className="section-title">SYSTEM_LOGS</h3>
            <div className="header-line"></div>
          </div>
          <div className="server-blade full-timeline">
            <div className="exp-item">
              <h4>Cloud Computing Intern</h4>
              <span className="date">Postulate Infotech | May 2025 - Jun 2025</span>
              <ul>
                <li>Configured AWS core services (EC2, S3, IAM) and implemented least-privilege IAM policies.</li>
                <li>Deployed containerized applications using Docker and explored IaaS, PaaS, and SaaS models.</li>
              </ul>
            </div>
            <div className="exp-item">
              <h4>Tech Content Writer Intern</h4>
              <span className="date">HyperHub | Sep 2025 - Oct 2025</span>
              <ul>
                <li>Developed technical content on AWS, Virtualization, Networking, and Cloud Security.</li>
                <li>Created technical documentation and knowledge base articles applying SEO best practices.</li>
              </ul>
            </div>
            <div className="exp-item" style={{ marginBottom: '0' }}>
              <h4>Web Development Intern</h4>
              <span className="date">Heal Bharat | Apr 2025 - May 2025</span>
              <ul>
                <li>Developed responsive, cross-browser compatible web applications following mobile-first design.</li>
                <li>Assisted in debugging, testing, and optimizing web applications to improve performance.</li>
              </ul>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* 05. Education & Certifications */}
      <AnimatedSection className="section-wrapper">
        <section id="education" className="container">
          <div className="section-header">
            <span className="header-tag">05</span>
            <h3 className="section-title">DATA_CORE</h3>
            <div className="header-line"></div>
          </div>
          <div className="edu-grid">
            <div className="server-blade">
              <h4>B.E. Computer Science</h4>
              <p className="date">Vel Tech High Tech Eng. College (2023 - 2027)</p>
              <p>CGPA: 8.0 / 10</p>
              <hr/>
              <h4>HSC (Class XII)</h4>
              <p className="date">Geetha Matric Hr. Sec. School (2023)</p>
              <p>Percentage: 86.6%</p>
            </div>
            <div className="server-blade">
              <h4>Certifications</h4>
              <ul className="cert-list">
                <li><span className="check-mark">✓</span> IBM Cloud Computing Fundamentals</li>
                <li><span className="check-mark">✓</span> Deloitte Australia Tech Simulation</li>
                <li><span className="check-mark">✓</span> SQL for Databases (IBM / Coursera)</li>
                <li><span className="check-mark">✓</span> Microsoft Excel Basics</li>
              </ul>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* 06. Connect / Network */}
      <AnimatedSection className="section-wrapper">
        <section id="connect" className="container">
          <div className="section-header">
            <span className="header-tag">06</span>
            <h3 className="section-title">NETWORK_INTERFACE</h3>
            <div className="header-line"></div>
          </div>
          <div className="server-blade connect-card">
            <p className="social-desc">Pinging network. Awaiting connections...</p>
            <div className="social-grid">
              <a href="https://hemapradhisha.netlify.app" target="_blank" rel="noreferrer" className="social-item">
                <FaLaptopCode className="social-icon" />
                <span>Portfolio</span>
                <small>hemapradhisha.netlify</small>
              </a>
              <a href="https://linkedin.com/in/hemapradhisha" target="_blank" rel="noreferrer" className="social-item">
                <FaLinkedin className="social-icon" />
                <span>LinkedIn</span>
                <small>/in/hemapradhisha</small>
              </a>
              <a href="https://github.com/HemaPradhishaBalasubramanian" target="_blank" rel="noreferrer" className="social-item">
                <FaGithub className="social-icon" />
                <span>GitHub</span>
                <small>HemaPradhisha</small>
              </a>
              <a href="https://behance.net/hemaprbalasub" target="_blank" rel="noreferrer" className="social-item">
                <SiBehance className="social-icon" />
                <span>Behance</span>
                <small>hemaprbalasub</small>
              </a>
              <a href="https://leetcode.com/u/sipRCLl097" target="_blank" rel="noreferrer" className="social-item">
                <SiLeetcode className="social-icon" />
                <span>LeetCode</span>
                <small>sipRCLl097</small>
              </a>
              <a href="https://codechef.com/users/hema_pradhi12" target="_blank" rel="noreferrer" className="social-item">
                <SiCodechef className="social-icon" />
                <span>CodeChef</span>
                <small>hema_pradhi12</small>
              </a>
              <a href="https://hackerrank.com/profile/hemapradhi12" target="_blank" rel="noreferrer" className="social-item">
                <FaNetworkWired className="social-icon" />
                <span>HackerRank</span>
                <small>hemapradhi12</small>
              </a>
            </div>
          </div>
        </section>
      </AnimatedSection>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Hemapradhisha Balasubramanian | SYSTEM READY FOR DEPLOYMENT</p>
      </footer>
    </div>
  );
};

export default Portfolio;