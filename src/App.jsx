import { lazy, Suspense, useEffect, useState } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import ScrollManager from './components/ScrollManager'
import ScrollProgress from './components/ScrollProgress'
import HalloweenBats from './components/HalloweenBats'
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

  if(month === 9) themes.push('halloween')
  if (month === 11) themes.push('christmas')

  return themes
}

const getDefaultTheme = (availableThemes) => {
  if (availableThemes.includes('christmas')) return 'christmas'
  if (availableThemes.includes('halloween')) return 'halloween'
  return 'dark'
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const availableThemes = getAvailableThemes()
  const [language, setLanguage] = useState(() =>
    window.localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'fr',
  )
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    return availableThemes.includes(savedTheme) ? savedTheme : getDefaultTheme(availableThemes)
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

  useEffect(() => {
    document.documentElement.lang = language
    document.title = 'Julien Segura — Portfolio'
    document
      .querySelector('meta[name="description"]')
      .setAttribute(
        'content',
        language === 'en'
          ? 'Portfolio of Julien Segura, computer science student.'
          : 'Portfolio de Julien Segura, étudiant en BUT Informatique.',
      )
  }, [language])

  return (
    <>
      <Suspense fallback={null}>
        <FantasyScene showCards={isDominionPage} theme={theme} />
      </Suspense>
      {theme === 'halloween' && <HalloweenBats />}
      <ScrollProgress />
      <ScrollManager />
      <nav className="nav">
        <div className="christmas-garland" aria-hidden="true" />
        <div className="nav-inner">
          <Link to="/" className="nav-logo" aria-label={language === 'en' ? 'Home' : 'Accueil'}>
            <img
              src={
                theme === 'christmas'
                  ? '/logo-christmas.svg'
                  : theme === 'halloween'
                    ? '/logo-halloween.svg'
                    : '/logo.svg'
              }
              alt=""
              width="34"
              height="34"
            />
          </Link>
          <button
            type="button"
            className={`nav-burger${menuOpen ? ' open' : ''}`}
            aria-label={
              menuOpen
                ? language === 'en'
                  ? 'Close menu'
                  : 'Fermer le menu'
                : language === 'en'
                  ? 'Open menu'
                  : 'Ouvrir le menu'
            }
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
                {language === 'en' ? 'About' : 'Présentation'}
              </Link>
            </li>
            <li>
              <Link to="/competences" onClick={closeMenu} className={navClass('/competences')}>
                {language === 'en' ? 'Skills' : 'Compétences'}
              </Link>
            </li>
            <li>
              <Link to="/projets" onClick={closeMenu} className={navClass('/projets')}>
                {language === 'en' ? 'Projects' : 'Projets'}
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={closeMenu} className={navClass('/contact')}>
                Contact
              </Link>
            </li>
            <li className="nav-preferences">
              <div className="theme-picker">
                <label htmlFor="theme-select">{language === 'en' ? 'Theme' : 'Thème'}</label>
                <select
                  id="theme-select"
                  value={theme}
                  onChange={(event) => {
                    window.localStorage.setItem('portfolio-theme', event.target.value)
                    setTheme(event.target.value)
                  }}
                >
                  <option value="dark">{language === 'en' ? 'Arcane' : 'Arcanes'}</option>
                  <option value="light">{language === 'en' ? 'Light' : 'Clair'}</option>
                  <option value="arcade">Arcade</option>
                  {availableThemes.includes('halloween') && (
                    <option value="halloween">Halloween</option>
                  )}
                  {availableThemes.includes('christmas') && (
                    <option value="christmas">{language === 'en' ? 'Christmas' : 'Noël'}</option>
                  )}
                </select>
              </div>
              <div className="theme-picker">
                <label htmlFor="language-select">{language === 'en' ? 'Language' : 'Langue'}</label>
                <select
                  id="language-select"
                  value={language}
                  onChange={(event) => {
                    window.localStorage.setItem('portfolio-language', event.target.value)
                    setLanguage(event.target.value)
                  }}
                >
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                </select>
              </div>
            </li>
          </ul>
        </div>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home theme={theme} language={language} />} />
          <Route path="/presentation" element={<Presentation language={language} />} />
          <Route path="/a-propos" element={<About language={language} />} />
          <Route path="/competences" element={<Skills language={language} />} />
          <Route path="/projets" element={<Projects language={language} />} />
          <Route path="/contact" element={<Contact language={language} />} />
          <Route path="/projet/:slug" element={<ProjectPage language={language} />} />
          <Route path="*" element={<Home theme={theme} language={language} />} />
        </Routes>
      </main>
      <footer>
        <div className="footer-inner">
          <span>
            ᛟ © {new Date().getFullYear()} Segura Julien ·{' '}
            {language === 'en' ? 'Computer Science Student' : 'Étudiant en informatique'}
          </span>
        </div>
      </footer>
    </>
  )
}
