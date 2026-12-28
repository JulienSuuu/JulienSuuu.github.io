import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

export default function About({ language }) {
  const isEnglish = language === 'en'
  return (
    <section id="about">
      <Reveal>
        <p className="kicker">· {isEnglish ? 'About' : 'À propos'} ·</p>
        <h2>{isEnglish ? 'Who am I?' : 'Qui suis-je ?'}</h2>
        <p className="section-sub">
          {isEnglish
            ? 'Computer science student passionate about web development.'
            : 'Étudiant en BUT Informatique, passionné de développement web.'}
        </p>
      </Reveal>
      <Reveal className="panel about-text" style={{ transitionDelay: '100ms' }}>
        <p>
          {isEnglish
            ? "I've been passionate about development for two years. I build web applications and enjoy understanding how the tools I use work."
            : "Passionné de développement depuis 2 ans. Je conçois des applications web et j'aime comprendre le fonctionnement des outils que j'utilise."}
        </p>
        <p className="teaser-link">
          <Link className="arcane-link" to="/presentation">
            {isEnglish ? 'Read my full introduction →' : 'Lire la présentation complète →'}
          </Link>
        </p>
      </Reveal>
    </section>
  )
}
