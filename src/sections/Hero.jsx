import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

export default function Hero({ theme, language }) {
  const isEnglish = language === 'en'
  return (
    <section className="hero" id="home">
      <Reveal>
        <img
          className="hero-emblem"
          src={
            theme === 'christmas'
              ? '/logo-christmas.svg'
              : theme === 'halloween'
                ? '/logo-halloween.svg'
                : '/logo.svg'
          }
          alt={isEnglish ? 'Portfolio emblem' : 'Emblème du portfolio'}
          width="72"
          height="72"
        />
        <p className="kicker">
          · Portfolio · {isEnglish ? 'Computer Science B.U.T.' : 'BUT Informatique'} ·
        </p>
      </Reveal>
      <Reveal as="h1" className="hero-title" style={{ transitionDelay: '100ms' }}>
        Julien Segura
      </Reveal>
      <Reveal style={{ transitionDelay: '180ms' }}>
        <div className="ornament">
          <span className="rune-mark">ᛉ</span>
        </div>
      </Reveal>
      <Reveal as="p" className="hero-sub" style={{ transitionDelay: '260ms' }}>
        <em>
          {isEnglish
            ? 'Computer science student, I enjoy building polished web applications and exploring video game development.'
            : "Étudiant en BUT Informatique, j'essaye au maximum de concevoir des applications web soignées et je m'intéresse au développement de jeux vidéo."}
        </em>
          <em>
              {isEnglish
                  ? " I'm looking for an internship starting in April 2027 or a work-study placement for the rest of my degree."
                  : ' Je cherche un stage dès avril 2027 ou une alternance pour la suite du BUT.'}
          </em>
      </Reveal>
      <Reveal className="hero-actions" style={{ transitionDelay: '340ms' }}>
        <a
          href="#projects"
          className="btn-rune"
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          {isEnglish ? 'View my projects ↓' : 'Voir mes projets ↓'}
        </a>
        <Link to="/presentation" className="btn-rune btn-rune-ghost">
          {isEnglish ? 'About me →' : 'À propos →'}
        </Link>
      </Reveal>
    </section>
  )
}
