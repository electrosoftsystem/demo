import './index.css'

const skills = [
  { name: 'Frontend Dev', pct: 92 },
  { name: 'React.js', pct: 90 },
  { name: 'Backend Dev', pct: 85 },
  { name: 'Node.js', pct: 88 },
  { name: 'Cyber Security', pct: 82 },
  { name: 'Ethical Hacking', pct: 78 },
]

const projects = [
  {
    title: 'SCAIPS.IN',
    desc: 'A full-stack platform live at scaips.in — built with modern web technologies and deployed at scale.',
    tags: ['React.js', 'Node.js', 'Full Stack'],
    href: 'https://www.scaips.in',
  },
  {
    title: 'IoT Project Hub',
    desc: 'IoT solutions platform at iot.getyourprojectdone.in — connecting hardware projects with real-world deployment.',
    tags: ['IoT', 'Node.js', 'Embedded Systems'],
    href: 'https://iot.getyourprojectdone.in',
  },
]

const contacts = [
  { label: 'Email', value: 'gajananchaudhari97724@gmail.com', href: 'mailto:gajananchaudhari97724@gmail.com' },
  { label: 'GitHub', value: 'github.com/gaju2214', href: 'https://github.com/gaju2214' },
  { label: 'LinkedIn', value: 'https://www.linkedin.com/in/gajanan-chaudhari-b37a41259/', href: 'https://www.linkedin.com/in/gajanan-chaudhari-b37a41259/' },
  { label: 'Website', value: 'www.scaips.in', href: 'https://www.scaips.in' },
]

export default function App() {
  return (
    <>
      <nav className="nav">
        <span className="nav-logo">G·C</span>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg-text" aria-hidden="true">PORTFOLIO</div>
        <div className="hero-content">
          <p className="hero-eyebrow fade-up delay-1">Full-Stack Developer &amp; Ethical Hacker</p>
          <h1 className="hero-name fade-up delay-2">
            Gajanan<br /><span>Chaudhari</span>
          </h1>
          <p className="hero-tagline fade-up delay-3">
            I build secure, scalable web apps and explore the offensive side of the web to make it safer.
          </p>
          <div className="hero-cta fade-up delay-4">
            <a href="#work" className="btn-primary">View My Work</a>
            <a href="#contact" className="btn-outline">Get In Touch</a>
          </div>
        </div>
        <div className="hero-scroll fade-up delay-5">Scroll to explore</div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="section">
        <div className="section-header">
          <span className="section-number">01</span>
          <h2 className="section-title">About Me</h2>
        </div>
        <div className="about-grid">
          <div className="about-text">
            <p>
              I'm <strong>Gajanan Chaudhari</strong>, a full-stack developer and ethical hacker
              passionate about building fast, functional web applications — and breaking them
              (with permission) to make them more secure.
            </p>
            <p>
              I work across the full stack with <strong>React.js</strong> on the frontend and
              <strong> Node.js</strong> on the backend. I've shipped live products like
              <strong> scaips.in</strong> and IoT platforms that bridge hardware and software.
            </p>
            <p>
              On the security side, I practice <strong>ethical hacking</strong> and cyber security
              — understanding vulnerabilities at the code level to build systems that are resilient
              by design.
            </p>
          </div>
          <div className="stats-grid">
            {[
              { num: '2+', label: 'Years Experience' },
              { num: '10+', label: 'Projects Shipped' },
              { num: '2', label: 'Live Platforms' },
              { num: '∞', label: 'Bugs Squashed' },
            ].map(s => (
              <div className="stat-item" key={s.label}>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="section">
        <div className="section-header">
          <span className="section-number">02</span>
          <h2 className="section-title">Skills</h2>
        </div>
        <div className="skills-list">
          {skills.map(sk => (
            <div className="skill-item" key={sk.name}>
              <span className="skill-name">{sk.name}</span>
              <div className="skill-bar">
                <div
                  className="skill-bar-fill"
                  style={{ width: `${sk.pct}%` }}
                />
              </div>
              <span className="skill-pct">{sk.pct}%</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── WORK ── */}
      <section id="work" className="section">
        <div className="section-header">
          <span className="section-number">03</span>
          <h2 className="section-title">Selected Work</h2>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <a className="project-card" href={p.href} target="_blank" rel="noopener noreferrer" key={p.title}>
              <span className="project-index">
                {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tags">
                {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="section">
        <div className="section-header">
          <span className="section-number">04</span>
          <h2 className="section-title">Contact</h2>
        </div>
        <div className="contact-inner">
          <p className="contact-intro">
            Got a project in mind?<br />
            Let's build something <em>unforgettable</em> together.
          </p>
          <div className="contact-links">
            {contacts.map(c => (
              <a className="contact-link" href={c.href} key={c.label}>
                <span className="contact-link-label">{c.label}</span>
                <span className="contact-link-value">{c.value}</span>
                <span className="contact-link-arrow">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <span className="footer-copy">© 2026 Gajanan Chaudhari. All rights reserved.</span>
        <span className="footer-made">Built with <span>♥</span> in React</span>
      </footer>
    </>
  )
}
