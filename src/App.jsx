
import {
  Terminal,
  User,
  Folder,
  Cpu,
  Shield,
  Cloud,
  Github,
  Linkedin,
  FileDown,
  ExternalLink,
  ArrowUpRight,
  Activity,
  Server,
  Code2,
  Menu,
  X,
  ChevronRight,
  Wifi,
} from "lucide-react";
import { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    name: "Linux Monitoring Platform",
    description:
      "A Linux infrastructure monitoring and alerting platform using Prometheus and Grafana to visualize server health and performance.",
    stack: ["Linux", "Prometheus", "Grafana", "Bash"],
    status: "DEPLOYED",
    icon: Activity,
  },
  {
    number: "02",
    name: "Dockerized 2048",
    description:
      "A containerized web application demonstrating Docker image creation, container deployment and application hosting.",
    stack: ["Docker", "Linux", "Nginx", "AWS EC2"],
    status: "COMPLETED",
    icon: Code2,
  },
  {
    number: "03",
    name: "AWS Hosted Hotel Management System",
    description:
      "A practical AWS Scalable and reliable Hotel Management system.",
    stack: ["Linux", "AWS", "Git", "Load Balancer"],
    status: "COMPLETED",
    icon: Server,
  },
];

const skills = [
  "AWS",
  "Linux",
  "Windows Server",
  "Docker",
  "Jenkins",
  "Ansible",
  "VMware",
  "Python",
  "Bash",
  "Prometheus",
  "Grafana",
  "Networking",
];

function App() {
  const [active, setActive] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { id: "about", label: "/about", icon: User },
    { id: "projects", label: "/projects", icon: Folder },
    { id: "skills", label: "/skills", icon: Cpu },
    { id: "experience", label: "/experience", icon: Shield },
  ];

  const navigate = (id) => {
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="portfolio">
      <header className="mobile-header">
        <a href="#top" className="brand">
          UJJWAL<span>.</span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <div className="workspace" id="top">
        <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
          <div className="identity">
            <div className="identity-name">UJJWAL<span>.</span></div>
            <div className="identity-handle">user@ujwalgamta</div>
            <div className="identity-role">
              <span className="online-dot" />
              INFRASTRUCTURE & SECURITY
            </div>
          </div>

          <div className="command-line">
            <span>~$</span>
            <span className="command-text">cd /portfolio</span>
            <span className="cursor" />
          </div>

          <nav className="navigation">
            <div className="nav-label">DIRECTORIES</div>
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={`nav-item ${active === item.id ? "active" : ""}`}
                  onClick={() => navigate(item.id)}
                >
                  <Icon size={19} />
                  <span>{item.label}</span>
                  <ChevronRight className="nav-arrow" size={15} />
                </button>
              );
            })}
          </nav>

          <div className="sidebar-bottom">
            <div className="sidebar-location">
              <span className="location-dot" />
              INDIA
            </div>
            <a
              href="https://github.com/ujjwalgamta"
              target="_blank"
              rel="noreferrer"
              className="sidebar-link"
            >
              <Github size={17} />
              GITHUB_PROFILE
              <ExternalLink size={13} />
            </a>
            <div className="sidebar-version">PORTFOLIO_BUILD v1.0.0</div>
          </div>
        </aside>

        <section className="content">
          <section className="panel intro-panel" id="about">
            <div className="panel-heading">
              <div>
                <span className="section-number">01.</span>
                <span className="section-title">SYSTEM.INIT()</span>
              </div>
              <span className="panel-path">/about</span>
            </div>

            <div className="terminal-output">
              <p>&gt; Initializing cloud_profile.sh...</p>
              <p>&gt; Loading infrastructure modules...</p>
              <p>&gt; Security protocols: <span>ACTIVE</span></p>
              <p>&gt; Cloud environment: <span>READY</span></p>
            </div>

            <div className="intro-message">
              <div className="greeting">Hello, I'm Ujjwal.</div>
              <h1>
                Building. Automating.
                <br />
                <span>Securing Infrastructure.</span>
              </h1>
              <p>
                Infrastructure & Security Engineer passionate about Linux,
                AWS, cloud technologies and DevOps automation.
              </p>
              <span className="typing-cursor" />
            </div>

            <div className="system-info">
              <div><span>Location:</span> INDIA</div>
              <div><span>Focus:</span> Cloud Infrastructure & DevOps</div>
              <div><span>Environment:</span> Linux / Windows / AWS</div>
            </div>
          </section>

          <section className="panel projects-panel" id="projects">
            <div className="panel-heading">
              <div>
                <span className="section-number">02.</span>
                <span className="section-title">EXECUTABLE_PROJECTS</span>
              </div>
              <a
                href="https://github.com/ujjwalgamta?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="panel-path"
              >
                /repositories <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="project-grid">
              {projects.map((project) => {
                const Icon = project.icon;
                return (
                  <article className="project-card" key={project.number}>
                    <div className="project-top">
                      <span className="project-number">
                        {project.number}_
                      </span>
                      <span className="project-status">
                        <span /> {project.status}
                      </span>
                    </div>

                    <div className="project-icon">
                      <Icon size={21} />
                    </div>

                    <h3>{project.name}</h3>
                    <p>{project.description}</p>

                    <div className="tech-tags">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <a
                      href="https://github.com/ujjwalgamta?tab=repositories"
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      <Github size={14} />
                      SOURCE_CODE
                      <ArrowUpRight size={13} />
                    </a>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="panel skills-panel" id="skills">
            <div className="panel-heading">
              <div>
                <span className="section-number">03.</span>
                <span className="section-title">SYSTEM_CAPABILITIES</span>
              </div>
              <span className="panel-path">/skills</span>
            </div>

            <div className="skills-intro">
              <Cloud size={22} />
              <span>TECHNOLOGIES & TOOLS</span>
            </div>

            <div className="skills-grid">
              {skills.map((skill) => (
                <div className="skill-item" key={skill}>
                  <span className="skill-indicator" />
                  {skill}
                </div>
              ))}
            </div>
          </section>

          <section className="panel experience-panel" id="experience">
            <div className="panel-heading">
              <div>
                <span className="section-number">04.</span>
                <span className="section-title">WORK_LOGS</span>
              </div>
              <span className="panel-path">/experience</span>
            </div>

            <div className="experience-entry">
              <div className="experience-icon">
                <Shield size={20} />
              </div>
              <div>
                <h3>Infrastructure & Security Engineer</h3>
                <p className="experience-type">CURRENT ROLE</p>
                <p>
                  Working across Windows and Linux environments, system
                  troubleshooting, device management and endpoint security operations.
                </p>
              </div>
            </div>
          </section>

          <footer className="footer-panel">
            <div className="footer-copy">
              <span className="footer-prompt">user@ujjwalgamta:~$</span>
              <span>Thanks for visiting my workspace.</span>
            </div>

            <div className="footer-links">
              <a
                href="https://github.com/ujjwalgamta"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={19} />
              </a>
              <a
                href="https://www.linkedin.com/in/ujjwal-gamta/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={19} />
              </a>
              <span className="footer-status">
                <Wifi size={14} /> ALL SYSTEMS NORMAL
              </span>
            </div>
          </footer>
        </section>
      </div>

     <a>
  className="resume-float"
  href={`${import.meta.env.BASE_URL}Ujjwal-Gamta-Resume.pdf`}
  download="Ujjwal-Gamta-Resume.pdf"

  <span className="resume-prompt">./</span>
  DOWNLOAD_RESUME.PDF
  <FileDown size={20} />
</a>

      <div className="copyright">
        DESIGNED & BUILT BY UJJWAL GAMTA <span>•</span> 2026
      </div>
    </main>
  );
}

export default App;