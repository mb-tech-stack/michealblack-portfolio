export default function Home() {
  return (
    <div>
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-text">MB</span>
          </div>
          <div className="nav-menu">
            <a href="#about" className="nav-link">About</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>
          <div className="nav-toggle">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      <header className="header">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
          <div className="shape shape-5"></div>
        </div>
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-text">Available for Opportunities</span>
            </div>
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Micheal Black</span>
            </h1>
            <p className="typing-text hero-subtitle">Senior Software Engineer | Innovator | Problem Solver</p>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">6+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Client Satisfaction</div>
              </div>
            </div>
            <div className="hero-actions">
              <a href="#contact" className="cta-button primary">Get In Touch</a>
              <a href="#projects" className="cta-button secondary">View My Work</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="profile-container">
              <div className="profile-glow"></div>
              <img src="/profile.svg" alt="Micheal Black" className="profile-image" />
              <div className="profile-overlay">
                <div className="tech-stack">
                  <span className="tech-icon">⚛️</span>
                  <span className="tech-icon">🐍</span>
                  <span className="tech-icon">☁️</span>
                  <span className="tech-icon">🤖</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-mouse">
            <div className="scroll-wheel"></div>
          </div>
          <div className="scroll-text">Scroll Down</div>
        </div>
      </header>

      <main className="container">
        <section className="section" id="about">
          <h2>About Me</h2>
          <p>
            As a dedicated Senior Software Engineer with over 6 years of experience in the tech industry,
            I specialize in developing scalable, efficient, and user-centric applications. My journey in
            software engineering has taken me through various roles where I've honed my skills in full-stack
            development, system architecture, and team leadership. I'm passionate about leveraging technology
            to solve complex problems and drive innovation.
          </p>
          <p>
            Currently based in Lehi, Utah, I hold a Bachelor's degree in Computer Science from Brigham Young University.
            When I'm not coding, you can find me exploring new technologies, contributing to open-source projects,
            or mentoring aspiring developers. I believe in continuous learning and staying at the forefront of
            technological advancements.
          </p>
          <p>
            My approach combines technical expertise with strong communication skills, allowing me to bridge
            the gap between complex technical solutions and business objectives. I'm always excited to take
            on new challenges and collaborate with talented teams to create impactful software solutions.
          </p>
        </section>

        <section className="section quote-section">
          <blockquote style={{ fontSize: '1.5em', fontStyle: 'italic', textAlign: 'center', color: '#cbd5e0', position: 'relative' }}>
            <span style={{ fontSize: '4em', color: '#667eea', position: 'absolute', left: '-50px', top: '-20px' }}>"</span>
            Code is not just a tool—it's a craft that shapes the future. Every line I write is a step toward innovation and excellence.
            <span style={{ fontSize: '4em', color: '#667eea', position: 'absolute', right: '-50px', bottom: '-40px' }}>"</span>
          </blockquote>
          <cite style={{ display: 'block', textAlign: 'center', marginTop: '20px', fontSize: '1.2em', color: '#a0aec0' }}>— Micheal Black</cite>
        </section>

        <section className="section" id="experience">
          <h2>Professional Experience</h2>
          <div className="timeline">
            <div className="timeline-item">
              <h4>Senior Software Engineer</h4>
              <div className="date">ICE Mortgage Technology • July 2024 - February 2026</div>
              <p>
                Leading development initiatives for mortgage technology platforms, focusing on system scalability
                and performance optimization. Collaborating with cross-functional teams to deliver high-impact
                solutions that streamline mortgage processing workflows. Implemented microservices architecture
                and improved system reliability by 40%.
              </p>
            </div>
            <div className="timeline-item">
              <h4>Senior Software Engineer</h4>
              <div className="date">Ostrich Cyber-Risk • April 2023 - July 2024</div>
              <p>
                Developed cybersecurity solutions and risk assessment tools. Implemented secure coding practices
                and contributed to the design of automated threat detection systems. Led a team of 5 developers
                in building a real-time security monitoring platform.
              </p>
            </div>
            <div className="timeline-item">
              <h4>Software Engineer</h4>
              <div className="date">Trinsic • November 2019 - February 2023</div>
              <p>
                Built and maintained web applications using modern JavaScript frameworks. Worked on API development,
                database optimization, and user interface enhancements to improve overall product performance.
                Reduced application load times by 60% through optimization techniques.
              </p>
            </div>
            <div className="timeline-item">
              <h4>Computer Lab Assistant</h4>
              <div className="date">Brigham Young University • April 2019 - November 2019</div>
              <p>
                Provided technical support and assistance to students and faculty. Managed lab equipment,
                troubleshot software issues, and conducted training sessions on various computing tools.
                Supported over 500 students with technical issues.
              </p>
            </div>
            <div className="timeline-item">
              <h4>Computer Programmer</h4>
              <div className="date">BYU Office of Information Technology • July 2018 - April 2019</div>
              <p>
                Developed custom software solutions for university administrative systems. Collaborated with
                IT teams to implement efficient data processing workflows and reporting tools. Created
                automated systems that saved 20 hours of manual work per week.
              </p>
            </div>
            <div className="timeline-item">
              <h4>Student Manager</h4>
              <div className="date">BYU Store • April 2016 - July 2018</div>
              <p>
                Managed retail operations, supervised student employees, and handled inventory management.
                Developed strong leadership and organizational skills while balancing academic responsibilities.
                Improved store efficiency and customer satisfaction ratings.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <h2>Featured Projects</h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image">🚀</div>
              <div className="project-content">
                <h4>Mortgage Processing Platform</h4>
                <p>A scalable mortgage processing system handling millions of transactions daily. Implemented microservices architecture with real-time data processing.</p>
                <div className="project-tech">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">MongoDB</span>
                  <span className="tech-tag">Docker</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">🛡️</div>
              <div className="project-content">
                <h4>Cybersecurity Risk Assessment Tool</h4>
                <p>Automated threat detection and risk assessment platform for enterprise security. Features real-time monitoring and AI-powered anomaly detection.</p>
                <div className="project-tech">
                  <span className="tech-tag">Python</span>
                  <span className="tech-tag">TensorFlow</span>
                  <span className="tech-tag">PostgreSQL</span>
                  <span className="tech-tag">AWS</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">📊</div>
              <div className="project-content">
                <h4>Data Analytics Dashboard</h4>
                <p>Real-time data visualization platform for business intelligence. Processes large datasets and provides interactive dashboards for decision-making.</p>
                <div className="project-tech">
                  <span className="tech-tag">Vue.js</span>
                  <span className="tech-tag">D3.js</span>
                  <span className="tech-tag">Python</span>
                  <span className="tech-tag">Redis</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">🔗</div>
              <div className="project-content">
                <h4>API Gateway Service</h4>
                <p>High-performance API gateway managing microservices communication. Includes rate limiting, authentication, and request routing.</p>
                <div className="project-tech">
                  <span className="tech-tag">Go</span>
                  <span className="tech-tag">Kubernetes</span>
                  <span className="tech-tag">gRPC</span>
                  <span className="tech-tag">Prometheus</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">📱</div>
              <div className="project-content">
                <h4>Mobile Banking App</h4>
                <p>Secure mobile banking application with biometric authentication and real-time transaction processing. Available on iOS and Android.</p>
                <div className="project-tech">
                  <span className="tech-tag">React Native</span>
                  <span className="tech-tag">Firebase</span>
                  <span className="tech-tag">Stripe</span>
                  <span className="tech-tag">Node.js</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">🤖</div>
              <div className="project-content">
                <h4>AI-Powered Code Review Tool</h4>
                <p>Machine learning-based code quality assessment tool that provides automated code reviews and suggestions for improvement.</p>
                <div className="project-tech">
                  <span className="tech-tag">Python</span>
                  <span className="tech-tag">PyTorch</span>
                  <span className="tech-tag">FastAPI</span>
                  <span className="tech-tag">Docker</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <h2>Technical Skills</h2>
          <div className="skills-container">
            <div className="skill-bar">
              <div className="skill-name">JavaScript/TypeScript</div>
              <div className="skill-progress" style={{ '--progress': '95%' }}></div>
            </div>
            <div className="skill-bar">
              <div className="skill-name">React/Next.js</div>
              <div className="skill-progress" style={{ '--progress': '90%' }}></div>
            </div>
            <div className="skill-bar">
              <div className="skill-name">Python</div>
              <div className="skill-progress" style={{ '--progress': '85%' }}></div>
            </div>
            <div className="skill-bar">
              <div className="skill-name">Node.js/Express</div>
              <div className="skill-progress" style={{ '--progress': '88%' }}></div>
            </div>
            <div className="skill-bar">
              <div className="skill-name">Database Design</div>
              <div className="skill-progress" style={{ '--progress': '82%' }}></div>
            </div>
            <div className="skill-bar">
              <div className="skill-name">Cloud Platforms (AWS/Azure)</div>
              <div className="skill-progress" style={{ '--progress': '80%' }}></div>
            </div>
            <div className="skill-bar">
              <div className="skill-name">DevOps/CI/CD</div>
              <div className="skill-progress" style={{ '--progress': '75%' }}></div>
            </div>
            <div className="skill-bar">
              <div className="skill-name">Machine Learning</div>
              <div className="skill-progress" style={{ '--progress': '70%' }}></div>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <h2>Contact Information</h2>
          <div className="contact-info">
            <div className="contact-item">
              <svg viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <div>
                <strong>Email</strong><br />
                michealtrentonblack@gmail.com
              </div>
            </div>
            <div className="contact-item">
              <svg viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <div>
                <strong>Phone</strong><br />
                +1 (385) 503-8854
              </div>
            </div>
            <div className="contact-item">
              <svg viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <div>
                <strong>Location</strong><br />
                1745 N 3830 W, Lehi, Utah, USA
              </div>
            </div>
            <div className="contact-item">
              <svg viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <div>
                <strong>LinkedIn</strong><br />
                <a href="https://www.linkedin.com/in/micheal-black-6027273b8" target="_blank" rel="noopener noreferrer" style={{ color: '#a0aec0' }}>
                  linkedin.com/in/micheal-black-6027273b8
                </a>
              </div>
            </div>
            <div className="contact-item">
              <svg viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 6.627 5.374 12 12 12s12-5.373 12-12c0-6.627-5.374-12-12-12zm4.11 16.072l-1.067-3.047c1.157-.459 1.95-1.395 1.95-2.621 0-1.381-1.009-2.521-2.462-2.906-.059-.013-.115-.02-.172-.02-.973 0-1.821.663-2.057 1.557l-1.057-3.021c.493-.146.99-.222 1.491-.222 3.048 0 5.525 2.31 5.525 5.148 0 2.815-2.431 5.122-5.475 5.122-.049 0-.097-.003-.144-.007zm-4.11.889c-.624 0-1.132-.504-1.132-1.128 0-.62.508-1.128 1.128-1.128.624 0 1.132.508 1.132 1.128 0 .62-.508 1.128-1.128 1.128zm-2.505-6.484c.624 0 1.132.504 1.132 1.128 0 .62-.508 1.128-1.128 1.128-.624 0-1.132-.508-1.132-1.128 0-.62.508-1.128 1.128-1.128z"/>
              </svg>
              <div>
                <strong>GitHub</strong><br />
                <a href="https://github.com/mb-tech-stack" target="_blank" rel="noopener noreferrer" style={{ color: '#a0aec0' }}>
                  github.com/mb-tech-stack
                </a>
              </div>
            </div>
            <div className="contact-item">
              <svg viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <div>
                <strong>Education</strong><br />
                BS Computer Science, BYU (2013-2019)
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Micheal Black. Built with Next.js and passion for excellence.</p>
          <p>"Code is poetry written in logic." - Michael Black</p>
        </div>
      </footer>
    </div>
  );
}