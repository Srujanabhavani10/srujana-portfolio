import Image from "next/image";
import type { ReactNode } from "react";
import PortfolioMotion from "@/components/PortfolioMotion";
import type { CSSProperties } from "react";
import { ABOUT, CONTACT, INTERNSHIP, PROJECTS, type Project } from "@/lib/data";

const navigation = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

function Arrow({ direction = "out" }: { direction?: "out" | "down" | "up" }) {
  return (
    <span className="arrow" aria-hidden="true">
      {{ out: "↗", down: "↓", up: "↑" }[direction]}
    </span>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="text-link" href={href} target="_blank" rel="noreferrer">
      {children} <Arrow />
    </a>
  );
}

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project" data-reveal id={`work-${project.id}`} style={{ "--project-accent": project.accent } as CSSProperties} aria-labelledby={`project-${project.id}`}>
      {project.image && (
        <div className="project-media">
          <div className="project-window">
            <Image
              src={project.image}
              alt={`${project.name} interface`}
              fill
              sizes="(max-width: 800px) 90vw, 52vw"
            />
          </div>
        </div>
      )}
      <div className="project-body">
        <div className="project-meta eyebrow">
          <span>{project.year}</span>
          {project.featured && <span>Featured project</span>}
        </div>
        <h3 id={`project-${project.id}`}>{project.name}</h3>
        <p>{project.tagline}</p>
        <Tags items={project.stack} />
        <details className="project-details">
          <summary aria-label={`Project details for ${project.name}`}>Project details</summary>
          <p>{project.description}</p>
          <ul>
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </details>
        <div className="project-links">
          <ExternalLink href={project.github}>Source code</ExternalLink>
          {project.live && project.live !== "#" && (
            <ExternalLink href={project.live}>Live demo</ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <PortfolioMotion />
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#top" aria-label="Srujana Bhavani, home">sb<span>.</span></a>
          <nav aria-label="Main navigation">
            {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a className="resume-link" href={CONTACT.resume} target="_blank" rel="noreferrer">
            Résumé <Arrow />
          </a>
        </div>
      </header>
      <main id="main">
        <section className="hero-runway" id="top" aria-labelledby="hero-title">
          <div className="hero-scene">
            <div className="hero-world" aria-hidden="true">
              <div className="hero-road">
                <Image src="/porsche-alpine-road.webp" alt="" fill priority sizes="(max-width: 640px) 1180px, 110vw" />
              </div>
              <div className="hero-car">
                <Image
                  src="/porsche-930.webp"
                  alt=""
                  fill
                  priority
                  unoptimized
                />
                <span className="hero-wheel hero-wheel-rear" />
                <span className="hero-wheel hero-wheel-front" />
              </div>
            </div>
            <div className="shell hero">
              <div className="hero-copy">
                <p className="eyebrow hero-role">Software engineer</p>
                <h1 id="hero-title">Srujana <em>Bhavani<span>.</span></em></h1>
                <p className="hero-intro">
                  I build full-stack applications and AI-powered tools, from searchable video
                  and real-time dashboards to cloud-backed APIs.
                </p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#work">Explore my work <Arrow direction="down" /></a>
                  <a className="text-link" href="#contact">Get in touch <Arrow /></a>
                </div>
              </div>
              <div className="hero-foot">
                <span className="eyebrow hero-location">{CONTACT.location} <span aria-hidden="true">/</span> Currently at Nosh</span>
                <a className="scroll-cue eyebrow" href="#work">Scroll to drive <Arrow direction="down" /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-spacing work-sequence">
            <div className="shell section-heading" data-reveal>
              <h2 id="work-title">Selected <em>work.</em></h2>
              <ExternalLink href={CONTACT.github}>More on GitHub</ExternalLink>
            </div>
            <nav className="project-index shell" aria-label="Jump to a project">
              {PROJECTS.map((project) => <a key={project.id} href={`#work-${project.id}`}>{project.name}</a>)}
            </nav>
            <div className="project-grid shell">
              {PROJECTS.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          </div>
        </section>

        <section className="shell section-spacing split-section" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title" data-reveal>Experience<span>.</span></h2>
          <div className="timeline">
            <article data-reveal>
              <p className="eyebrow">{INTERNSHIP.period}</p>
              <h3>{INTERNSHIP.role}</h3>
              <p className="organization">{INTERNSHIP.company}</p>
              <p>{INTERNSHIP.summary}</p>
              <Tags items={INTERNSHIP.technologies} />
              <details className="project-details role-details">
                <summary>Internship responsibilities</summary>
                <ul>
                  {INTERNSHIP.responsibilities.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </details>
            </article>
            {ABOUT.experience.map(({ role, org, detail }) => (
              <article key={org} data-reveal>
                <h3>{role}</h3>
                <p className="organization">{org}</p>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="shell section-spacing split-section">
            <div className="about-heading" data-reveal>
              <h2 id="about-title">A little <em>about me.</em></h2>
              <p>{ABOUT.intro}</p>
              <p>{ABOUT.focus}</p>
              <p>I am developing the Node.js and MongoDB backend for <ExternalLink href="https://github.com/Srujanabhavani10/MINDEASE">MindEase</ExternalLink>, a student well-being app for mood tracking and journaling.</p>
              <a className="text-link" href={CONTACT.resume} target="_blank" rel="noreferrer">
                Read my résumé <Arrow />
              </a>
            </div>
            <div>
              <h3 className="eyebrow about-label">Technical toolkit</h3>
              <dl className="skill-list">
                {Object.entries(ABOUT.skills).map(([category, skills]) => (
                  <div key={category} data-reveal>
                    <dt>{category}</dt>
                    <dd>{skills.join(" · ")}</dd>
                  </div>
                ))}
                <div data-reveal>
                  <dt>Learning</dt>
                  <dd>{ABOUT.learning.join(" · ")}</dd>
                </div>
              </dl>
              <div className="education" data-reveal>
                <h3 className="eyebrow about-label">Education</h3>
                <p className="organization">{ABOUT.education.school}</p>
                <p>{ABOUT.education.degree}</p>
                <p>{ABOUT.education.years} · GPA {ABOUT.education.gpa}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-road" aria-hidden="true">
            <Image src="/porsche-alpine-road.webp" alt="" fill sizes="100vw" />
          </div>
          <div className="shell section-spacing">
            <h2 id="contact-title" data-reveal>Let’s <em>talk.</em></h2>
            <a className="contact-email" href={`mailto:${CONTACT.email}`} data-reveal>{CONTACT.email} <Arrow /></a>
            <div className="contact-socials" data-reveal>
              <ExternalLink href={CONTACT.github}>GitHub</ExternalLink>
              <ExternalLink href={CONTACT.linkedin}>LinkedIn</ExternalLink>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <p>Srujana Bhavani</p>
          <a className="text-link" href="#top">Back to top <Arrow direction="up" /></a>
        </div>
      </footer>
    </>
  );
}
