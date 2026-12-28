import { lazy, Suspense, useEffect, useState } from 'react'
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

const getAvailableThemes = () => {
  const month = new Date().getMonth()
  const themes = ['dark', 'light', 'arcade']

  if (month === 9) themes.push('halloween')
  if (month === 11) themes.push('christmas')

  return themes
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const availableThemes = getAvailableThemes()
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    return availableThemes.includes(savedTheme) ? savedTheme : 'dark'
  })
  const closeMenu = () => setMenuOpen(false)
  const { pathname } = useLocation()
  const isDominionPage = pathname === '/projet/dominion'
  const navClass = (path) =>
    pathname === path || (path === '/projets' && pathname.startsWith('/projet/'))
      ? 'active'
      : ''

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <>
      <Suspense fallback={null}>
        <FantasyScene showCards={isDominionPage} theme={theme} />
      </Suspense>
      <ScrollProgress />
      <ScrollManager />
      <nav className="nav">
        <div className="christmas-garland" aria-hidden="true" />
        <div className="nav-inner">
          <Link to="/" className="nav-logo" aria-label="Accueil">
            <img
              src={theme === 'christmas' ? '/logo-christmas.svg' : '/logo.svg'}
              alt=""
              width="34"
              height="34"
            />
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
            <li>
              <div className="theme-picker">
                <label htmlFor="theme-select">Thème</label>
                <select
                  id="theme-select"
                  value={theme}
                  onChange={(event) => {
                    window.localStorage.setItem('portfolio-theme', event.target.value)
                    setTheme(event.target.value)
                  }}
                >
                  <option value="dark">Arcanes</option>
                  <option value="light">Clair</option>
                  <option value="arcade">Arcade</option>
                  {availableThemes.includes('halloween') && (
                    <option value="halloween">Halloween</option>
                  )}
                  {availableThemes.includes('christmas') && <option value="christmas">Noël</option>}
                </select>
              </div>
            </li>
          </ul>
        </div>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home theme={theme} />} />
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
