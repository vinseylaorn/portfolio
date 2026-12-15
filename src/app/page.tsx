import Image from 'next/image'
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Boxes,
  Braces,
  ClipboardList,
  CloudUpload,
  Database,
  Download,
  GitBranch,
  Mail,
  MapPin,
  Monitor,
  Network,
  Radio,
  ScanLine,
  Server,
  Sparkles,
} from 'lucide-react'
import { ContactForm, Nav, PhnomPenhTime } from '../components/Controls'
import Projects from '../components/Projects'
import SocialLinks from '../components/SocialLinks'
import Stack from '../components/Stack'
import { TechMark, Wordmark } from '../components/TechMark'
import { basePath, cv, email, experience, skills, status, workflow } from '../data'

const categoryIcons = [Monitor, Server, Database, CloudUpload, Sparkles, Boxes]
const stageIcons = [ClipboardList, Network, Database, Braces, ScanLine, GitBranch, CloudUpload, Radio]

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="identity">
            <Image src={basePath + '/images/avatar.webp'} width={48} height={48} alt="" />
            <div>
              <strong>Orn Vinseyla</strong>
              <span>
                <MapPin size={12} /> Phnom Penh, Cambodia
              </span>
            </div>
          </div>
          <h1>
            Building digital products.
            <br />
            <em>From code to cloud.</em>
          </h1>
          <p className="role">
            Full-Stack Developer <span>/</span> DevOps &amp; AI-Assisted Development
          </p>
          <p className="lead">
            I build web applications from the interface to the database, and take care of the infrastructure
            that keeps them running.
          </p>
          {status && <p className="status">{status}</p>}
          <div className="hero-actions">
            <a className="button primary" href="#projects">
              Explore my work <ArrowDown />
            </a>
            <a className="button secondary" href={cv} download>
              <Download /> Download CV
            </a>
          </div>
          <SocialLinks includeEmail />
        </div>
        <Stack />
      </div>
      <div className="stack-band">
        <div className="wrap core-stack">
          <span className="mono-label">Core stack</span>
          {['Next.js', 'Vue.js', 'Nuxt.js', 'TypeScript', 'Laravel', 'MySQL', 'Docker', 'GitHub'].map((name) => (
            <span className="core-tech" key={name}>
              <TechMark name={name} />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section wrap about">
      <div className="portrait">
        <Image
          src={basePath + '/images/portrait.webp'}
          width={520}
          height={713}
          alt="Orn Vinseyla wearing a navy suit"
        />
      </div>
      <div>
        <h2>About me</h2>
        <p className="about-lead">I’m Orn, a full-stack developer based in Phnom Penh.</p>
        <p>
          I work across the layers of a web application, from designing a database and its APIs to building
          the screens people use every day. My projects include retail and restaurant systems, Telegram bot
          integration, and exchange-rate data integration.
        </p>
        <p>
          I use AI tools to explore approaches and review ideas. I test the result, work through deployment
          issues, and carry what I learn into the next release.
        </p>
        <a className="text-link" href="#experience">
          Work experience <ArrowRight size={16} />
        </a>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section surface-section">
      <div className="wrap">
        <h2>Tech stack</h2>
        <div className="skill-grid">
          {skills.map(({ name, tools }, index) => {
            const Icon = categoryIcons[index]
            return (
              <article key={name} className="skill-card">
                <Icon className="section-icon" aria-hidden="true" />
                <h3>{name}</h3>
                <ul className="skill-tools">
                  {tools.map((tool) => (
                    <li key={tool}>
                      <TechMark name={tool} />
                      {tool}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Workflow() {
  return (
    <section className="wrap section">
      <h2>How I Build Software</h2>
      <ol className="workflow">
        {workflow.map(([name, detail], index) => {
          const Icon = stageIcons[index]
          return (
            <li key={name}>
              <span className="stage-icon">
                <Icon size={18} />
              </span>
              <h3>{name}</h3>
              <p>{detail}</p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="surface-section section">
      <div className="wrap history">
        <div>
          <h2>Work experience</h2>
          <div className="timeline">
            {experience.map((job) => (
              <article key={job.company}>
                <span className="date">{job.date}</span>
                <h3>{job.role}</h3>
                <strong>{job.company}</strong>
                <p>{job.description}</p>
              </article>
            ))}
          </div>
        </div>
        <div>
          <h2>Education</h2>
          <div className="timeline">
            <article>
              <span className="date">2022 – 2026</span>
              <h3>Bachelor’s in Information Technology</h3>
              <strong>University of South-East Asia</strong>
              <p>Web development, database management, software engineering, and programming.</p>
            </article>
          </div>
          <details className="more-skills">
            <summary>Languages &amp; professional skills</summary>
            <p>Khmer (native) · English (intermediate)</p>
            <p>
              Problem-solving, teamwork, communication, independent learning, adaptability, responsibility,
              and time management.
            </p>
          </details>
        </div>
      </div>
    </section>
  )
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <section id="projects" className="section wrap projects">
          <h2>Featured projects</h2>
          <Projects />
        </section>
        <About />
        <Skills />
        <Workflow />
        <Experience />
        <section id="contact" className="section wrap contact">
          <div>
            <h2>Let’s build something together.</h2>
            <p>
              I’m interested in software development opportunities and collaborations. Tell me what you’re
              working on.
            </p>
            <a className="email" href={'mailto:' + email}>
              <Mail size={18} />
              {email}
            </a>
            <SocialLinks />
            <a className="text-link" href={cv} download>
              <Download size={16} /> Download CV
            </a>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer id="footer" className="site-footer">
        <div className="wrap">
          <div className="footer-main">
            <a className="brand" href="#home" aria-label="Vinseyla.dev home">
              <Wordmark />
              <span className="footer-role">Full-Stack Developer</span>
            </a>
            <Image
              className="skyline"
              src={basePath + '/images/phnom-penh.svg'}
              width={660}
              height={136}
              alt=""
            />
            <SocialLinks compact />
          </div>
          <div className="footer-meta">
            <small>© {new Date().getFullYear()} Orn Vinseyla</small>
            <span className="footer-location">
              <MapPin size={14} aria-hidden="true" /> Phnom Penh, Cambodia
              <PhnomPenhTime />
            </span>
            <a className="back-top" href="#home">
              Back to top <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
