import Reveal from '../components/Reveal'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <Reveal>
        <p className="kicker">· Contact ·</p>
        <h2 className="contact-title">Me contacter</h2>
        <p className="section-sub">
          Une question, une opportunité ou simplement un message : écris-moi,
          je réponds rapidement.
        </p>
      </Reveal>
      <Reveal style={{ transitionDelay: '120ms' }}>
        <a className="contact-email" href="mailto:juliensegura0305@gmail.com">
          juliensegura0305@gmail.com
        </a>
        <div className="contact-links">
          <a href="https://github.com/JulienSuuu" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/julien-segura-aa95663aa" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="/cv.pdf" download>
            CV (PDF)
          </a>
        </div>
      </Reveal>
    </section>
  )
}
