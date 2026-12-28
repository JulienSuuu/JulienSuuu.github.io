import { useState } from 'react'
import Reveal from '../components/Reveal'

const CV_VARIANTS = [
  { id: 'fullstack', label: 'Full-Stack', file: '/cv-fullstack.pdf' },
  { id: 'backend', label: 'Back-end', file: '/cv-backend.pdf' },
  { id: 'creative', label: 'Créatif', file: '/cv-creative.pdf' },
]

const JOURNEY = [
  {
    period: 'En Cours',
    title: 'BUT Informatique — IUT de Montpellier-Sète',
    detail:
      'Formation professionnalisante : développement POO et web, bases de données et projets en équipe.',
  },
  {
    period: '2022 à 2025',
    title: 'Baccalauréat Général, Mention Bien — Lycée Jules Guesde',
  },
]

const INTERESTS = ['Programmation', 'Lecture', 'Voyage', 'Football']

export default function Presentation({ language }) {
  const isEnglish = language === 'en'
  const [cvVariant, setCvVariant] = useState('fullstack')
  const currentCV = CV_VARIANTS.find((v) => v.id === cvVariant)
  const journey = isEnglish
    ? [
        {
          period: 'In progress',
          title: 'B.U.T. in Computer Science — IUT of Montpellier-Sète',
          detail:
            'Career-focused degree covering object-oriented and web development, databases, and team projects.',
        },
        {
          period: '2022 to 2025',
          title: 'French General Baccalaureate, with honours — Lycée Jules Guesde',
        },
      ]
    : JOURNEY
  const interests = isEnglish
    ? ['Programming', 'Reading', 'Travel', 'Football']
    : INTERESTS

  return (
    <article>
      <section>
        <Reveal>
          <p className="kicker">· {isEnglish ? 'About' : 'À propos'} ·</p>
          <h1 className="page-title">{isEnglish ? 'About me' : 'Présentation'}</h1>
          <p className="page-tagline">
            {isEnglish
              ? 'My background, interests, and career plans.'
              : "Mon parcours, mes centres d'intérêt et mes projets professionnels."}
          </p>
        </Reveal>

        <Reveal className="content-block">
          <h3>{isEnglish ? 'Biography' : 'Biographie'}</h3>
          <p>
            {isEnglish
              ? "I'm Julien Segura. Discovering computer science was a real turning point: I found that I loved building software. As that interest grew, I took time to explore the other parts of my degree, and programming soon became the path I wanted to follow."
              : "Je m'appelle Julien Segura. L'informatique a été une véritable révélation : j'ai découvert que j'adorais développer. Cette passion naissante s'est accompagnée d'une prise de recul nécessaire sur les autres disciplines du BUT, et assez rapidement, la programmation s'est imposée comme une évidence."}
          </p>
          <p>
            {isEnglish
              ? "As a second-year computer science student, I'm especially enthusiastic about web development, object-oriented programming, and continually learning new technologies."
              : "En tant qu'étudiant en seconde année de BUT Informatique, je mets beaucoup d'enthousiasme et d'entrain dans le développement web, la programmation orientée objet et l'apprentissage continu de nouveaux outils technologiques."}
          </p>
          <p>
            {isEnglish
              ? 'During my degree, I have contributed to several collaborative projects, including a native PHP web application, the Dominion card game, and a Godot video game created during Code Game Jam 2026.'
              : "Durant ce cursus, j'ai eu la possibilité de participer à plusieurs projets collaboratifs, comme le développement d'une application web en PHP natif, la création d'un jeu de carte, Dominion, ou la création d'un jeu vidéo sous Godot durant la Code Game Jam 2026."}
          </p>
          <p>
            {isEnglish
              ? "Outside programming, my experience at McDonald's helped me develop key people skills, including staying calm under pressure, being responsive, and providing good service. Playing football has taught me teamwork, perseverance, and commitment."
              : "En dehors de la programmation, j'ai développé des qualités humaines essentielles grâce à mon expérience chez McDonald's (gestion du stress, réactivité, sens du service) et à ma pratique du football, qui m'ont appris l'esprit d'équipe, la persévérance et le goût de l'effort collectif."}
          </p>
        </Reveal>

        <Reveal className="content-block">
          <h3>{isEnglish ? 'Interests' : "Centres d'intérêt"}</h3>
          <p>{isEnglish ? 'My interests:' : "Mes centres d'intérêt :"}</p>
          <ul className="skill-list interests-list">
            {interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="content-block">
          <h3>{isEnglish ? 'Education' : 'Parcours de formation'}</h3>
          <ul className="journey">
            {journey.map((step) => (
              <li key={step.title}>
                <span className="journey-period">{step.period}</span>
                <div>
                  <span className="journey-title">{step.title}</span>
                  {step.detail && <p>{step.detail}</p>}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="content-block">
          <h3>{isEnglish ? 'Looking ahead' : 'Vision pour le futur'}</h3>
          <p>
            {isEnglish
              ? "After my degree, I want to become a back-end developer, either in web or video game development. I'm still discovering which field suits me best, and that's exactly what I want to find out."
              : 'Après le BUT, je souhaite devenir développeur back-end, que ce soit dans le web ou dans le jeu vidéo, je ne sais pas encore lequel des deux univers me correspondra le mieux, et c’est précisément ce que je veux découvrir.'}
          </p>
          <p>
            {isEnglish
              ? "That's why a work-study placement appeals to me: it would let me try both fields with an experienced team and make an informed choice."
              : "C'est pour cela que l'alternance m'intéresse beaucoup : elle me permettra d'essayer ces deux terrains avec une équipe expérimentée et de choisir en connaissance de cause."}
          </p>
        </Reveal>

        <Reveal className="content-block">
          <div className="panel cv-panel">
            <div>
              <h3 style={{ marginBottom: 8 }}>{isEnglish ? 'My résumé' : 'Mon CV'}</h3>
              <p style={{ color: 'var(--dim)', fontStyle: 'italic' }}>
                {isEnglish ? 'Up to date.' : 'CV à jour.'}
              </p>
              <div
                className="cv-variants"
                role="group"
                aria-label={isEnglish ? 'Résumé versions' : 'Variantes du CV'}
              >
                {CV_VARIANTS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    className={cvVariant === v.id ? 'active' : ''}
                    onClick={() => setCvVariant(v.id)}
                  >
                    {isEnglish && v.id === 'creative' ? 'Creative' : v.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="cv-actions">
              <a className="btn-rune" href={currentCV.file} download>
                {isEnglish ? 'Download résumé' : 'Télécharger le CV'}
              </a>
              <a className="btn-rune btn-rune-ghost" href="https://www.linkedin.com/in/julien-segura-aa95663aa" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a className="btn-rune btn-rune-ghost" href="https://github.com/JulienSuuu" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </article>
  )
}
