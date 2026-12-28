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

export default function Skills({ language }) {
  const isEnglish = language === 'en'
  const trees = isEnglish
    ? [
        {
          title: 'Languages',
          description: 'Languages I use regularly.',
          items: ['Java', 'Kotlin', 'Native PHP', 'SQL'],
        },
        {
          title: 'Frameworks & Web',
          description: 'Tools for building complete applications.',
          items: ['Spring Boot', 'React', 'TypeScript', 'JavaScript', 'REST API'],
        },
        {
          title: 'Databases',
          description: 'Data modeling and administration.',
          items: ['PostgreSQL', 'Oracle', 'Hibernate'],
        },
        {
          title: 'Tools & Methods',
          description: 'Everyday tools and ways of working.',
          items: ['Docker', 'Git', 'Trello', 'PHPUnit', 'Agile / Scrum', 'Godot', 'GDScript'],
        },
      ]
    : TREES
  return (
    <section id="skills">
      <Reveal>
        <p className="kicker">· {isEnglish ? 'Skills' : 'Compétences'} ·</p>
        <h2>{isEnglish ? 'My skills' : 'Mes compétences'}</h2>
        <p className="section-sub">
          {isEnglish
            ? 'The technologies I use regularly.'
            : "Les technologies que j'utilise régulièrement."}
        </p>
      </Reveal>
      <div className="skills-grid">
        {trees.map((tree, i) => (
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
