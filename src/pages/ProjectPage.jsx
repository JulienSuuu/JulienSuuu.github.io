import { Link, useParams } from 'react-router-dom'
import ProjectCarousel from '../components/ProjectCarousel'
import Reveal from '../components/Reveal'
import { PROJECTS } from '../data/projects.js'

export default function ProjectPage({ language }) {
  const isEnglish = language === 'en'
  const { slug } = useParams()
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  const projectSource = PROJECTS[index]

  if (!projectSource) {
    return (
      <section>
        <p className="kicker">· {isEnglish ? 'Page not found' : 'Page introuvable'} ·</p>
        <h1 className="page-title">
          {isEnglish ? 'This page does not exist' : "Cette page n'existe pas"}
        </h1>
        <p className="section-sub">
          {isEnglish
            ? 'The requested page does not exist or has been moved.'
            : "La page demandée n'existe pas ou a été déplacée."}
        </p>
        <p style={{ marginTop: 30 }}>
          <Link className="btn-rune" to="/">
            {isEnglish ? 'Back to home' : "Retour à l'accueil"}
          </Link>
        </p>
      </section>
    )
  }

  const project = isEnglish ? { ...projectSource, ...projectSource.en } : projectSource
  const nextSource = PROJECTS[(index + 1) % PROJECTS.length]
  const next = isEnglish ? { ...nextSource, ...nextSource.en } : nextSource
  const images = project.images?.length
    ? project.images
    : [`/projets/${project.slug}.svg`]

  return (
    <article>
      <section>
        <Reveal>
          <Link className="back-link" to="/projets">
            {isEnglish ? '← Back to projects' : '← Retour aux projets'}
          </Link>
          <p className="kicker">
            · {isEnglish ? 'Project' : 'Projet'} {project.numeral} ·
          </p>
          <h1 className="page-title">{project.title}</h1>
          <p className="page-tagline">{project.tagline}</p>
        </Reveal>
        <Reveal className="meta-row" style={{ transitionDelay: '100ms' }}>
          <div className="meta-item">
            <span className="meta-label">{isEnglish ? 'Period' : 'Période'}</span>
            <span className="meta-value">{project.period}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">{isEnglish ? 'Role' : 'Rôle'}</span>
            <span className="meta-value">{project.role}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Stack</span>
            <span className="meta-value">{project.stack.join(' · ')}</span>
          </div>
        </Reveal>

        {project.progress && (
          <Reveal className="content-block project-progress">
            <h3>{isEnglish ? 'Project progress' : 'Avancement du projet'}</h3>
            <div className="progress-metrics">
              {project.progress.metrics.map((metric) => (
                <article key={metric.label} className="panel progress-metric">
                  <strong>{metric.value}</strong>
                  <h4>{metric.label}</h4>
                  <p>{metric.detail}</p>
                </article>
              ))}
            </div>
            <p className="progress-note">{project.progress.note}</p>
          </Reveal>
        )}

        <Reveal className="content-block project-visual">
          <ProjectCarousel
            key={project.slug}
            images={images}
            title={project.title}
            language={language}
          />
        </Reveal>

        <Reveal className="content-block">
          <h3>{isEnglish ? 'Context' : 'Contexte'}</h3>
          {project.context.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </Reveal>

        <Reveal className="content-block">
          <h3>{isEnglish ? 'What I built' : "Ce que j'ai fait"}</h3>
          <div className="missions-grid">
            {project.learnings.map((item) => (
              <article key={item.title} className="panel mission-card">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal className="content-block">
          <h3>{isEnglish ? 'Outcome' : 'Bilan'}</h3>
          <p>{project.outro}</p>
        </Reveal>

        <Reveal className="content-block">
          <h3>{isEnglish ? 'Skills used' : 'Compétences mobilisées'}</h3>
          <div className="stack-tags">
            {project.stack.map((tech) => (
              <span key={tech} className="stack-tag">
                {tech}
              </span>
            ))}
          </div>
          {project.gitLink && (
            <p className="project-page-links">
              <a
                className="arcane-link"
                href={project.gitLink}
                target="_blank"
                rel="noreferrer"
              >
                {isEnglish ? 'Source code ↗' : 'Code source ↗'}
              </a>
            </p>
          )}
        </Reveal>

        <Reveal className="next-quest">
          <p className="kicker">· {isEnglish ? 'Next project' : 'Projet suivant'} ·</p>
          <Link to={`/projet/${next.slug}`} className="next-quest-link">
            {next.title} →
          </Link>
        </Reveal>
      </section>
    </article>
  )
}
