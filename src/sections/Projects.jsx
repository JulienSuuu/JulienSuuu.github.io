import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import { PROJECTS } from '../data/projects.js'

const GROUPS = [
  { key: 'universitaire', title: 'Projets universitaires' },
  { key: 'hackaton', title: 'Hackaton' },
  { key: 'personnel', title: 'Projets personnels' },
]
const CATEGORIES = [
  { key: 'all', label: 'Toutes' },
  { key: 'universitaire', label: 'Universitaires' },
  { key: 'hackaton', label: 'Hackaton' },
  { key: 'personnel', label: 'Personnels' },
]

export default function Projects({ language }) {
  const isEnglish = language === 'en'
  const groups = isEnglish
    ? [
        { key: 'universitaire', title: 'University Projects' },
        { key: 'hackaton', title: 'Game Jam' },
        { key: 'personnel', title: 'Personal Projects' },
      ]
    : GROUPS
  const categories = isEnglish
    ? [
        { key: 'all', label: 'All' },
        { key: 'universitaire', label: 'University' },
        { key: 'hackaton', label: 'Game Jam' },
        { key: 'personnel', label: 'Personal' },
      ]
    : CATEGORIES
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [techFilter, setTechFilter] = useState('all')
  const allTechs = [...new Set(PROJECTS.flatMap((p) => p.stack))].sort()
  const hasFilters = categoryFilter !== 'all' || techFilter !== 'all'
  const filtered = PROJECTS.filter(
    (p) =>
      (categoryFilter === 'all' || p.category === categoryFilter) &&
      (techFilter === 'all' || p.stack.includes(techFilter)),
  )
  const visibleGroups = groups.filter(
    (g) =>
      (categoryFilter === 'all' || g.key === categoryFilter) &&
      (filtered.some((p) => p.category === g.key) || !hasFilters),
  )

  return (
    <section id="projects">
      <Reveal>
        <p className="kicker">· {isEnglish ? 'Projects' : 'Projets'} ·</p>
        <h2>{isEnglish ? 'My projects' : 'Mes projets'}</h2>
        <p className="section-sub">
          {isEnglish
            ? 'University, game jam, and personal projects. Each has its own details page.'
            : 'Projets universitaires, hackatons et personnels. Chacun a sa propre page de détail.'}
        </p>
      </Reveal>

      <Reveal className="project-filters">
        <div
          className="filter-categories"
          role="group"
          aria-label={isEnglish ? 'Filter by category' : 'Filtrer par catégorie'}
        >
          {categories.map((c) => (
            <button
              key={c.key}
              type="button"
              className={categoryFilter === c.key ? 'active' : ''}
              onClick={() => setCategoryFilter(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <select
          className="filter-select"
          value={techFilter}
          onChange={(e) => setTechFilter(e.target.value)}
          aria-label={isEnglish ? 'Filter by technology' : 'Filtrer par technologie'}
        >
          <option value="all">{isEnglish ? 'All technologies' : 'Toutes les technos'}</option>
          {allTechs.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Reveal>

      {visibleGroups.map((group) => {
        const items = filtered.filter((p) => p.category === group.key)
        return (
          <div key={group.key} className="project-group">
            <Reveal>
              <h3 className="project-group-title">{group.title}</h3>
            </Reveal>
            {items.length === 0 ? (
              <p className="project-empty">
                {isEnglish
                  ? 'There are no projects in this category yet.'
                  : 'Aucun projet dans cette rubrique pour le moment.'}
              </p>
            ) : (
              <div className="project-list">
                {items.map((project, i) => {
                  const copy = isEnglish ? project.en : project
                  return (
                    <Reveal key={project.slug} style={{ transitionDelay: `${i * 100}ms` }}>
                      <Link to={`/projet/${project.slug}`} className="project-row project-row-link">
                        <span className="project-index">{project.numeral}</span>
                        <div>
                          <h3>{copy.title || project.title}</h3>
                          <p>{copy.summary}</p>
                          <span className="project-meta">
                            {project.stack.join(' · ')} · {copy.period}
                          </span>
                        </div>
                        <div className="project-links">
                          <span className="project-open">
                            {isEnglish ? 'View project →' : 'Voir le projet →'}
                          </span>
                        </div>
                      </Link>
                    </Reveal>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
      {visibleGroups.length === 0 && (
        <p className="project-empty">
          {isEnglish ? 'No projects match these filters.' : 'Aucun projet ne correspond aux filtres.'}
        </p>
      )}
    </section>
  )
}
