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

export default function Presentation() {
  const [cvVariant, setCvVariant] = useState('fullstack')
  const currentCV = CV_VARIANTS.find((v) => v.id === cvVariant)

  return (
    <article>
      <section>
        <Reveal>
          <p className="kicker">· À propos ·</p>
          <h1 className="page-title">Présentation</h1>
          <p className="page-tagline">
            Mon parcours, mes centres d'intérêt et mes projets professionnels.
          </p>
        </Reveal>

        <Reveal className="content-block">
          <h3>Biographie</h3>
          <p>
            Je m'appelle Julien Segura. L'informatique a été une véritable
            révélation : j'ai découvert que j'adorais développer. Cette passion
            naissante s'est accompagnée d'une prise de recul nécessaire sur les
            autres disciplines du BUT, et assez rapidement, la programmation
            s'est imposée comme une évidence.
          </p>
          <p>
            En tant qu'étudiant en seconde année de BUT Informatique, je mets
            beaucoup d'enthousiasme et d'entrain dans le développement web,
            la programmation orientée objet et l'apprentissage continu de
            nouveaux outils technologiques.
          </p>
          <p>
            Durant ce cursus, j'ai eu la possibilité de participer à plusieurs
            projets collaboratifs, comme le développement d'une application web
            en PHP natif, la création d'un jeu de carte, Dominion, ou la création d'un jeu vidéo sous Godot durant la
            Code Game Jam 2026.
          </p>
          <p>
            En dehors de la programmation, j'ai développé des qualités humaines
            essentielles grâce à mon expérience chez McDonald's (gestion du
            stress, réactivité, sens du service) et à ma pratique du football,
            qui m'ont appris l'esprit d'équipe, la persévérance et le goût de
            l'effort collectif.
          </p>
        </Reveal>

        <Reveal className="content-block">
          <h3>Centres d'intérêt</h3>
          <p>Mes centres d'intérêt :</p>
          <ul className="skill-list interests-list">
            {INTERESTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="content-block">
          <h3>Parcours de formation</h3>
          <ul className="journey">
            {JOURNEY.map((step) => (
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
          <h3>Vision pour le futur</h3>
          <p>
            Après le BUT, je souhaite devenir développeur back-end, que ce soit
            dans le web ou dans le jeu vidéo, je ne sais pas encore lequel des
            deux univers me correspondra le mieux, et c'est précisément ce que
            je veux découvrir.
          </p>
          <p>
            C'est pour cela que l'alternance m'intéresse beaucoup : elle me
            permettra d'essayer ces deux terrains avec une équipe
            expérimentée et de choisir en connaissance de cause.
          </p>
        </Reveal>

        <Reveal className="content-block">
          <div className="panel cv-panel">
            <div>
              <h3 style={{ marginBottom: 8 }}>Mon CV</h3>
              <p style={{ color: 'var(--dim)', fontStyle: 'italic' }}>
                CV à jour.
              </p>
              <div className="cv-variants" role="group" aria-label="Variantes du CV">
                {CV_VARIANTS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    className={cvVariant === v.id ? 'active' : ''}
                    onClick={() => setCvVariant(v.id)}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="cv-actions">
              <a className="btn-rune" href={currentCV.file} download>
                Télécharger le CV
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
