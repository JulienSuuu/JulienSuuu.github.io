import Reveal from '../components/Reveal'

const TREES = [
  {
    title: 'Langages',
    description: 'Les langages que je pratique régulièrement.',
    items: ['Java', 'Kotlin', 'PHP natif', 'SQL'],
  },
  {
    title: 'Frameworks & web',
    description: 'Pour construire des applications complètes.',
    items: ['Spring Boot', 'React', 'TypeScript', 'JavaScript', 'API REST'],
  },
  {
    title: 'Bases de données',
    description: 'Modélisation et administration des données.',
    items: ['PostgreSQL', 'Oracle', 'Hibernate'],
  },
  {
    title: 'Outils & méthodes',
    description: "L'outillage du quotidien et la façon de travailler.",
    items: ['Docker', 'Git', 'Trello', 'PHPUnit', 'Agile / Scrum', 'Godot', 'GDScript'],
  },
]

export default function Skills() {
  return (
    <section id="skills">
      <Reveal>
        <p className="kicker">· Compétences ·</p>
        <h2>Mes compétences</h2>
        <p className="section-sub">
          Les technologies que j'utilise régulièrement.
        </p>
      </Reveal>
      <div className="skills-grid">
        {TREES.map((tree, i) => (
          <Reveal key={tree.title} className="panel skill-col" style={{ transitionDelay: `${i * 100}ms` }}>
            <h3>{tree.title}</h3>
            <p>{tree.description}</p>
            <ul className="skill-list">
              {tree.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
