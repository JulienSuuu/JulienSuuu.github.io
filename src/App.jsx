import { lazy, Suspense, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import ScrollManager from './components/ScrollManager'
import ScrollProgress from './components/ScrollProgress'
import Home from './pages/Home.jsx'
import Presentation from './pages/Presentation.jsx'
import ProjectPage from './pages/ProjectPage.jsx'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

const FantasyScene = lazy(() => import('./components/FantasyScene'))

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const { pathname } = useLocation()
  const isDominionPage = pathname === '/projet/dominion'
  const navClass = (path) =>
    pathname === path || (path === '/projets' && pathname.startsWith('/projet/'))
      ? 'active'
      : ''

  return (
    <>
      <Suspense fallback={null}>
        <FantasyScene showCards={isDominionPage} />
      </Suspense>
      <ScrollProgress />
      <ScrollManager />
      <nav className="nav">
        <div className="nav-inner">
          <Link to="/" className="nav-logo" aria-label="Accueil">
            <img src="/logo.svg" alt="" width="34" height="34" />
          </Link>
          <button
            type="button"
            className={`nav-burger${menuOpen ? ' open' : ''}`}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
            <li>
              <Link to="/presentation" onClick={closeMenu} className={navClass('/presentation')}>
                Présentation
              </Link>
            </li>
            <li>
              <Link to="/competences" onClick={closeMenu} className={navClass('/competences')}>
                Compétences
              </Link>
            </li>
            <li>
              <Link to="/projets" onClick={closeMenu} className={navClass('/projets')}>
                Projets
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={closeMenu} className={navClass('/contact')}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/presentation" element={<Presentation />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/competences" element={<Skills />} />
          <Route path="/projets" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projet/:slug" element={<ProjectPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer>
        <div className="footer-inner">
          <span>ᛟ © {new Date().getFullYear()} Segura Julien</span>
        </div>
      </footer>
    </>
  )
}
