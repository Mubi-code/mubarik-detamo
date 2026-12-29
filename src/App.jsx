import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  Cpu,
  Database,
  FileText,
  Github,
  Layers,
  Linkedin,
  Mail,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';
import Header from './components/Header.jsx';
import ProjectCard from './components/ProjectCard.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import SectionHeading from './components/SectionHeading.jsx';
import { journey, profile, projects, services, skillCategories } from './data/portfolio.js';

const emailHref = `mailto:${profile.email}?subject=${encodeURIComponent(profile.contactSubject)}`;

function SocialLinks() {
  return (
    <div className="social-links">
      <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
        <Github size={17} />
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
        <Linkedin size={17} />
      </a>
      <a href={emailHref} aria-label="Email Mubarik">
        <Mail size={17} />
      </a>
      {profile.cvUrl && (
        <a href={profile.cvUrl} target="_blank" rel="noreferrer" aria-label="View CV">
          <FileText size={17} />
        </a>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero wrap" id="home">
      <div className="hero-copy reveal">
        <p className="eyebrow">
          <span className="status-dot" /> OPEN TO INTERNSHIPS, FREELANCE WORK &amp; COLLABORATION
        </p>
        <h1>
          I Build Practical <span>Digital Solutions</span> That Solve Real Problems
          <span className="period">.</span>
        </h1>
        <p className="hero-intro">
          I’m <strong>{profile.name}</strong> — {profile.supportingMessage}
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#contact">
            Let’s Work Together <ArrowUpRight size={16} />
          </a>
          <a className="button button-plain" href="#projects">
            Explore My Projects <ArrowRight size={16} />
          </a>
        </div>
        <div className="hero-bottom">
          <SocialLinks />
          <a href="#about" className="scroll-cue">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
        </div>
      </div>
      <div className="hero-art reveal" style={{ '--delay': '130ms' }} aria-hidden="true">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit-dot" />
        <div className="code-window">
          <div className="window-bar">
            <div className="window-dots">
              <i />
              <i />
              <i />
            </div>
            <span>mubarik / portfolio.jsx</span>
            <Braces size={15} />
          </div>
          <div className="code-body">
            <div className="code-line">
              <span>01</span>
              <code>
                <b>const</b> developer = {'{'}
              </code>
            </div>
            <div className="code-line">
              <span>02</span>
              <code>
                &nbsp; name: <em>'Mubarik Detamo Lire'</em>,
              </code>
            </div>
            <div className="code-line">
              <span>03</span>
              <code>
                &nbsp; role: <em>'Full-Stack Web Developer'</em>,
              </code>
            </div>
            <div className="code-line">
              <span>04</span>
              <code>
                &nbsp; focus: <em>'Practical Products'</em>,
              </code>
            </div>
            <div className="code-line">
              <span>05</span>
              <code>
                &nbsp; building: <i>true</i>
              </code>
            </div>
            <div className="code-line">
              <span>06</span>
              <code>{'}'};</code>
            </div>
            <div className="code-line code-comment">
              <span>07</span>
              <code>// solving real-world problems</code>
            </div>
            <div className="terminal-line">
              <span>➜</span> npm run build <b>✓ ready</b>
            </div>
          </div>
        </div>
        <div className="float-chip chip-top">
          <Code2 size={15} /> SOFTWARE ENGINEERING STUDENT
        </div>
        <div className="float-chip chip-bottom">
          <Sparkles size={15} /> PRACTICAL DIGITAL PRODUCTS
        </div>
        <div className="art-caption">
          Clarity, reliability,
          <br />
          and real-world value.
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section wrap" id="about">
      <SectionHeading
        eyebrow="ABOUT ME"
        title={
          <>
            Engineering with
            <br />
            <span>purpose &amp; clarity.</span>
          </>
        }
        note={profile.title}
      />
      <div className="about-grid">
        <div className="about-visual reveal">
          <figure className="portrait-card">
            <div className="portrait-frame">
              <img src={profile.photo} alt={profile.photoAlt} width="900" height="900" />
            </div>
            <figcaption className="portrait-caption">
              <strong>{profile.name}</strong>
              <span>Software Engineering · Wachemo University</span>
            </figcaption>
          </figure>
          <div className="about-stamp" aria-hidden="true">
            IDEAS
            <br />
            INTO
            <br />
            <b>PRODUCTS</b>
          </div>
        </div>
        <div className="about-copy reveal" style={{ '--delay': '100ms' }}>
          <p className="lead">
            I’m a third-year Software Engineering student at Wachemo University focused on
            turning real-world problems into reliable, accessible web applications.
          </p>
          <p>{profile.intro}</p>
          <p>
            From designing a 33-table MySQL database for a university department portal
            (CampusHub) to building an Amharic audio transcription workflow with FastAPI and
            Groq Whisper, I learn by shipping practical software and taking responsibility for
            every layer of the stack.
          </p>
          <div className="about-facts">
            <div>
              <span>01</span>
              <strong>Problem-first</strong>
              <small>Understand the user workflow before writing code.</small>
            </div>
            <div>
              <span>02</span>
              <strong>Full-stack mindset</strong>
              <small>Connect clean interfaces with solid backend logic.</small>
            </div>
            <div>
              <span>03</span>
              <strong>Honest craft</strong>
              <small>Write maintainable code and keep improving.</small>
            </div>
          </div>
          <a className="text-link" href="#journey">
            Explore my learning journey <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

const categoryIcons = {
  frontend: Layers,
  backend: Server,
  database: Database,
  tools: Wrench,
  ai: Cpu,
};

function Skills() {
  return (
    <section className="section section-tint" id="skills">
      <div className="wrap">
        <SectionHeading
          eyebrow="TECHNICAL SKILLS"
          title={
            <>
              Tools I use to
              <br />
              <span>ship products.</span>
            </>
          }
          note="Organized by category and backed by real project experience."
        />
        <div className="skills-grid skills-tiers">
          {skillCategories.map((cat, i) => {
            const CatIcon = categoryIcons[cat.id] || Code2;
            return (
              <article
                className="skill-card skill-tier reveal"
                style={{ '--delay': `${i * 65}ms` }}
                key={cat.id}
              >
                <div className="skill-card-head">
                  <span>0{i + 1}</span>
                  <CatIcon size={18} aria-hidden="true" />
                </div>
                <h3>{cat.label}</h3>
                <p>{cat.description}</p>
                <ul className="skill-list">
                  {cat.items.map((item) => (
                    <li key={item.name}>
                      <strong>{item.name}</strong>
                      {item.note && <span>{item.note}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Projects({ onSelectProject }) {
  return (
    <section className="section wrap" id="projects">
      <SectionHeading
        eyebrow="SELECTED WORK"
        title={
          <>
            Problems solved
            <br />
            <span>through software.</span>
          </>
        }
        note="Click 'Read case study' on any project to inspect the architecture, challenges, and my contribution."
      />
      <div className={`projects-grid${projects.length < 3 ? ' projects-grid-compact' : ''}`}>
        {projects.map((project, i) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={i}
            total={projects.length}
            onSelect={onSelectProject}
          />
        ))}
      </div>
      <div className="project-foot reveal">
        <p>Have an idea worth building?</p>
        <a className="text-link" href="#contact">
          Let’s talk about it <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section section-dark" id="journey">
      <div className="wrap">
        <SectionHeading
          eyebrow="EDUCATION & JOURNEY"
          title={
            <>
              Progress over
              <br />
              <span>perfect.</span>
            </>
          }
          note="An honest timeline of my Software Engineering studies and practical project work."
        />
        <div className="journey-layout">
          <div className="journey-intro reveal">
            <p>
              Every project is an opportunity to strengthen my engineering fundamentals and
              deliver more reliable software.
            </p>
            <a href="#contact" className="button button-light">
              Connect with me <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="timeline">
            {journey.map((item, i) => (
              <article
                className="timeline-item reveal"
                key={item.title}
                style={{ '--delay': `${i * 100}ms` }}
              >
                <div className="timeline-marker">0{i + 1}</div>
                <div className="timeline-content">
                  <span className="timeline-date">{item.date}</span>
                  <h3>{item.title}</h3>
                  <strong>{item.place}</strong>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section wrap" id="services">
      <SectionHeading
        eyebrow="SERVICES"
        title={
          <>
            Solutions built
            <br />
            <span>for real needs.</span>
          </>
        }
        note="I build practical web applications that help businesses and individuals solve real-world problems."
      />
      <p className="services-label reveal">CORE CAPABILITIES</p>
      <div className="services-grid">
        {services.available.map(([num, title, text]) => (
          <article className="service-item reveal" key={num}>
            <span className="service-number">{num}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <ArrowUpRight size={18} />
          </article>
        ))}
      </div>
      <p className="services-label reveal">
        DEVELOPING CAPABILITY <small>Actively building experience</small>
      </p>
      <ul className="developing-list reveal">
        {services.developing.map(([title, text]) => (
          <li key={title}>
            <strong>{title}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="wrap contact-wrap">
        <div className="contact-main reveal">
          <p className="eyebrow">
            <span className="eyebrow-mark" /> LET’S WORK TOGETHER
          </p>
          <h2>
            Let’s build
            <br />
            something <span>useful.</span>
          </h2>
          <p>
            Have an idea or a problem that needs a digital solution? Let’s discuss how we can
            build something useful together.
          </p>
          <a className="contact-email" href={emailHref}>
            {profile.email} <ArrowUpRight size={19} />
          </a>
        </div>
        <div className="contact-side reveal" style={{ '--delay': '140ms' }}>
          <div className="contact-orbit">
            <span>M.</span>
            <i />
            <i />
            <i />
          </div>
          <p>
            Open to internships,
            <br />
            freelance &amp; collaboration.
          </p>
          <SocialLinks />
          <div className="contact-location">
            <span>BASED IN</span>
            <a href={profile.locationUrl} target="_blank" rel="noreferrer">
              <strong>{profile.location}</strong>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <a className="wordmark footer-brand" href="#home">
          <span className="wordmark-icon">M.</span>
          <span>
            {profile.shortName}
            <small>Building practical digital products.</small>
          </span>
        </a>
        <nav aria-label="Footer navigation">
          {[
            ['About', '#about'],
            ['Skills', '#skills'],
            ['Projects', '#projects'],
            ['Services', '#services'],
            ['Contact', '#contact'],
          ].map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <span className="copyright">
          © {new Date().getFullYear()} {profile.name}
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      targets.forEach((target) => target.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries, activeObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            activeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -35px 0px' }
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects onSelectProject={setSelectedProject} />
        <Journey />
        <Services />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
