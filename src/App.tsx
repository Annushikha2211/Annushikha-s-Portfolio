
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Menu,
  X,
  Code2,
  Database,
  Server,
  Terminal,
  GraduationCap,
  ExternalLink,
  Download,
  MapPin,
  CheckCircle2,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Smart Booking System",
    type: "FULL STACK · REAL-TIME",
    description:
      "A real-time seat reservation platform featuring live seat maps, countdown timers, concurrency handling and secure payment workflows.",
    image: "/images/smart-booking.png",
    stack: ["React", "TypeScript", "PostgreSQL", "Redis", "Prisma", "Socket.IO", "Stripe"],
    github: "https://github.com/Annushikha2211/SMART-BOOKING",
    live: "#",
  },
  {
    number: "02",
    name: "Expense Tracker",
    type: "MERN STACK · FINTECH",
    description:
      "A personal finance management application with transaction management, JWT authentication, analytics and interactive expense reports.",
    image: "/images/expense-tracker.png",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Recharts"],
    github: "https://github.com/Annushikha2211/expense-tracker",
    live: "https://expense-tracker-annushikha.vercel.app",
  },
  {
    number: "03",
    name: "Real-Time Chat App",
    type: "FULL STACK · COMMUNICATION",
    description:
      "A real-time messaging application with user authentication, online presence, typing indicators and multimedia communication features.",
    image: "/images/chat-app.png",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.IO"],
    github: "https://github.com/Annushikha2211/CHAT-APP",
    live: "#",
  },
];

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: ["React.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Vite", "React Router"],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "Socket.IO", "WebSockets", "Nodemailer", "Stripe"],
  },
  {
    title: "Databases & Caching",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "Redis", "Prisma ORM", "Mongoose"],
  },
  {
    title: "Tools & Engineering",
    icon: Terminal,
    skills: ["C++", "Git", "GitHub", "Postman", "Docker", "Vercel", "Render", "VS Code"],
  },
];

const achievements = [
  {
    title: "Mess Committee",
    description: "ETP Mess Committee Member at NIT Hamirpur.",
  },
  {
    title: "Karate",
    description: "Earned an Orange Belt in Karate.",
  },
  {
    title: "Hackathons",
    description: "Participated in a hackathon and gained collaborative problem-solving experience.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          AV<span>.</span>
        </a>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["About", "Skills", "Projects", "Education", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}

          <a
            className="nav-resume"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-wrap" id="home">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="availability">
              <span className="status-dot" />
              OPEN TO INTERNSHIP OPPORTUNITIES
            </div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Annushikha
              <br />
              <span>Verma.</span>
            </h1>

            <h2>
              
                Software Developer | Full Stack & Backend Engineer
                     <span className="accent">/</span> Problem Solver
            </h2>

            <p className="hero-description">
              I build scalable web applications, intuitive interfaces and
              reliable backend systems. Turning ideas into meaningful
              digital experiences through code.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                Explore My Work <ArrowUpRight size={18} />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                <Download size={17} /> Download Resume
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/Annushikha2211"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <span className="social-brand social-github">GH</span>
              </a>

              <a
                href="https://linkedin.com/in/annushikha-verma-099449326/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <span className="social-brand social-linkedin">in</span>
              </a>

              <a
                href="mailto:annushikha1508@gmail.com"
                aria-label="Email"
              >
                <Mail />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="profile-frame">
              <img
                src="/images/profile.png"
                alt="Annushikha Verma"
              />
            </div>

            <div className="floating-card card-top">
              <span className="card-icon">
                <Code2 size={18} />
              </span>
              <span>
                <strong>Full Stack</strong>
                <small>Development</small>
              </span>
            </div>

            <div className="floating-card card-bottom">
              <span className="status-dot" />
              <span>
                <strong>Building & Learning</strong>
                <small>One project at a time</small>
              </span>
            </div>

            <span className="visual-caption">
              BASED IN INDIA · NIT HAMIRPUR
            </span>
          </motion.div>

          <a href="#about" className="scroll-cue">
            <ArrowDown size={16} /> SCROLL TO EXPLORE
          </a>
        </section>

        {/* ABOUT */}
        <section className="about section-wrap section" id="about">
          <div className="section-label">01 / ABOUT ME</div>

          <div className="about-grid">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">
                Engineering ideas
                <br />
                into <span>digital reality.</span>
              </h2>
            </motion.div>

            <motion.div
              className="about-copy"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p>
                I'm an Electronics and Communication Engineering student
                at NIT Hamirpur with a strong interest in full stack
                development and software engineering.
              </p>

              <p>
                I enjoy building end-to-end applications, working with
                databases, designing APIs and solving engineering problems.
                My focus is on writing maintainable code and creating
                products that solve real problems.
              </p>

              <div className="about-location">
                <MapPin size={16} /> Himachal Pradesh, India
              </div>
            </motion.div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="skills section-wrap section" id="skills">
          <div className="section-label">02 / TECHNICAL EXPERTISE</div>

          <div className="section-heading-row">
            <h2 className="section-title">
              My <span>toolkit.</span>
            </h2>
            <p>Technologies I use to build and ship products.</p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <motion.div
                  className="skill-card"
                  key={group.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="skill-card-top">
                    <Icon size={23} />
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{group.title}</h3>

                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="projects section-wrap section" id="projects">
          <div className="section-label">03 / SELECTED WORK</div>

          <div className="section-heading-row">
            <h2 className="section-title">
              Things I've <span>built.</span>
            </h2>
            <p>Real applications. Real engineering. Continuous learning.</p>
          </div>

          <div className="project-list">
            {projects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.name} />
                  <span className="project-number">
                    {project.number}
                  </span>
                </div>

                <div className="project-info">
                  <p className="eyebrow">{project.type}</p>
                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-tags">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <Code2 size={17} /> Source Code
                      <ArrowUpRight size={15} />
                    </a>

                    {project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Demo <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section
          className="education section-wrap section"
          id="education"
        >
          <div className="section-label">04 / EDUCATION</div>

          <h2 className="section-title">
            The <span>foundation.</span>
          </h2>

          <motion.div
            className="education-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="education-icon">
              <GraduationCap size={30} />
            </div>

            <div className="education-info">
              <span className="eyebrow">2024 — 2028</span>

              <h3>
                National Institute of Technology, Hamirpur
              </h3>

              <p>
                B.Tech · Electronics and Communication Engineering
              </p>

              <span className="education-note">
                Undergraduate Student
              </span>
            </div>

            <span className="education-location">
              HIMACHAL PRADESH, INDIA
            </span>
          </motion.div>
        </section>

        {/* ACHIEVEMENTS */}
        <section className="achievements section-wrap section">
          <div className="section-label">05 / BEYOND CODE</div>

          <h2 className="section-title">
            More than <span>just code.</span>
          </h2>

          <div className="achievement-grid">
            {achievements.map((item) => (
              <div className="achievement-card" key={item.title}>
                <CheckCircle2 />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section
          className="contact section-wrap section"
          id="contact"
        >
          <div className="section-label">06 / LET'S CONNECT</div>

          <div className="contact-content">
            <p className="eyebrow">
              HAVE A PROJECT OR OPPORTUNITY?
            </p>

            <h2>
              Let's build
              <br />
              <span>something great.</span>
            </h2>

            <p className="contact-description">
              I'm open to internship opportunities, collaborations
              and conversations about software engineering.
            </p>

            <a
              href="mailto:annushikha1508@gmail.com"
              className="btn-primary contact-btn"
            >
              Get In Touch <ArrowUpRight size={18} />
            </a>

            <a
              href="mailto:annushikha1508@gmail.com"
              className="contact-email"
            >
              annushikha1508@gmail.com
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer section-wrap">
        <a href="#home" className="brand">
          AV<span>.</span>
        </a>

        <p>Designed & built with care by Annushikha Verma.</p>

        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>

        <span className="copyright">
          © {new Date().getFullYear()} ALL RIGHTS RESERVED
        </span>
      </footer>
    </>
  );
}

export default App;

