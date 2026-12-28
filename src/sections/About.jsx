import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

export default function About() {
  return (
    <section id="about">
      <Reveal>
        <p className="kicker">· À propos ·</p>
        <h2>Qui suis-je ?</h2>
        <p className="section-sub">
          Étudiant en BUT Informatique, passionné de développement web.
        </p>
      </Reveal>
      <Reveal className="panel about-text" style={{ transitionDelay: '100ms' }}>
        <p>
          Passionné de développement depuis 2 ans. Je conçois des
          applications web et j'aime comprendre le fonctionnement des outils
          que j'utilise. Mes projets perso, comme Dominion, sont nés de cours ou de projets universitaires
          que j'ai ensuite continués.
        </p>
        <p className="teaser-link">
          <Link className="arcane-link" to="/presentation">
            Lire la présentation complète →
          </Link>
        </p>
      </Reveal>
    </section>
  )
}
