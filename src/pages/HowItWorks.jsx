import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../App.css'
import logo from '../assets/images/logo.jpg'
import FounderModal from '../components/FounderModal'
import Footer from '../components/Footer'
import Seo from '../components/Seo'
import IndustryCategories from '../components/IndustryCategories'

function HowItWorks() {
  const navigate = useNavigate()
  const [isFounderOpen, setIsFounderOpen] = useState(false)

  const goHome = () => {
    navigate('/')
    window.scrollTo(0, 0)
  }

  const scrollToDownload = () => {
    navigate('/')
    setTimeout(() => {
      document.getElementById('download-app')?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  useEffect(() => {
    let cancelled = false
    let timer = null
    const mountJourneys = () => {
      const journey = window.FrenviJourney
      if (!journey || cancelled) return false
      journey.mount('hiw-poster-journey', journey.posterConfig)
      journey.mount('hiw-doer-journey', journey.doerConfig)
      return true
    }
    if (mountJourneys()) return
    timer = setInterval(() => {
      if (mountJourneys()) clearInterval(timer)
    }, 200)
    const stop = setTimeout(() => clearInterval(timer), 10000)
    return () => {
      cancelled = true
      clearInterval(timer)
      clearTimeout(stop)
    }
  }, [])

  return (
    <div className="page">
      <Seo
        title="How Frenvi Works — Hourly Jobs & Hiring Made Simple"
        description="How Frenvi works for workers and businesses: post a Boon, get matched, OTP-confirmed work, instant payouts. Hourly jobs and hiring across India."
        path="/how-it-works"
      />
      <nav className="navbar">
        <input type="checkbox" id="nav-toggle" className="nav-toggle" />
        <div className="nav-left">
          <img src={logo} alt="Frenvi" className="logo-img" onClick={goHome} style={{ cursor: 'pointer' }} />
        </div>
        <ul className="nav-links">
          <li><a href="#" onClick={(e) => { e.preventDefault(); goHome() }}>Home</a></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/tutorials">Tutorials</Link></li>
          <li><Link to="/next-wave">Next Wave</Link></li>
          <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToDownload() }}>Download frenvi</a></li>
          <li><a href="#" onClick={(e) => { e.preventDefault(); setIsFounderOpen(true) }}>Ask founder</a></li>
          <li><Link to="/crazy-corner">Crazy corner</Link></li>
        </ul>
        <div className="nav-right">
          <button className="icon-btn" aria-label="Download app" onClick={() => window.open('https://play.google.com/store/apps/details?id=com.frenvi.co', '_blank')}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/>
              <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z"/>
            </svg>
          </button>
        </div>
        <label htmlFor="nav-toggle" className="nav-burger" aria-label="Menu">
          <span></span><span></span><span></span>
        </label>
        <div className="mobile-menu">
          <a href="#" onClick={(e) => { e.preventDefault(); document.getElementById('nav-toggle').checked = false; goHome() }}>Home</a>
          <a href="#" onClick={(e) => { e.preventDefault(); document.getElementById('nav-toggle').checked = false; navigate('/blog') }}>Blog</a>
          <a href="#" onClick={(e) => { e.preventDefault(); document.getElementById('nav-toggle').checked = false; navigate('/tutorials') }}>Tutorials</a>
          <a href="#" onClick={(e) => { e.preventDefault(); document.getElementById('nav-toggle').checked = false; navigate('/next-wave') }}>Next Wave</a>
          <a href="#" onClick={(e) => { e.preventDefault(); document.getElementById('nav-toggle').checked = false; scrollToDownload() }}>Download frenvi</a>
          <a href="#" onClick={(e) => { e.preventDefault(); document.getElementById('nav-toggle').checked = false; setIsFounderOpen(true) }}>Ask founder</a>
          <a href="#" onClick={(e) => { e.preventDefault(); document.getElementById('nav-toggle').checked = false; navigate('/crazy-corner') }}>Crazy corner</a>
          <a className="mobile-download" href="https://play.google.com/store/apps/details?id=com.frenvi.co" target="_blank" rel="noreferrer" onClick={(e) => { document.getElementById('nav-toggle').checked = false; }}>Get the app</a>
        </div>
      </nav>
      <label htmlFor="nav-toggle" className="mobile-backdrop" aria-hidden="true" />

      <section className="seo-page">
        <div className="seo-container">
          <p className="seo-eyebrow">How It Works</p>
          <h1>How Frenvi Works — For Posters & Doers</h1>
          <p className="seo-lead">
            Frenvi makes hourly work simple: businesses post a Boon, workers complete it,
            and payment happens instantly — confirmed by OTP at both ends.
          </p>
        </div>
      </section>

      <section className="seo-page seo-tight seo-dark">
        <div className="seo-container">
          <h2>Work & Hiring Categories</h2>
          <p>Frenvi covers hourly and one-day roles across these industries:</p>
          <IndustryCategories />
        </div>
      </section>

      <section className="seo-page seo-tight">
        <div className="seo-container">
          <div id="hiw-poster-journey"></div>
        </div>
      </section>

      <section className="seo-page seo-tight">
        <div className="seo-container">
          <div id="hiw-doer-journey"></div>
          <div className="seo-cta-row">
            <Link to="/for-workers" className="seo-link">Find hourly work →</Link>
            <Link to="/for-businesses" className="seo-link">Hire workers →</Link>
          </div>
        </div>
      </section>

      <FounderModal isOpen={isFounderOpen} onClose={() => setIsFounderOpen(false)} />
      <Footer />
    </div>
  )
}

export default HowItWorks
