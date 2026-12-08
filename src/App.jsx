import './App.css'
import heroImage from './assets/images/hero.png'
import logo from './assets/images/logo.jpg'
import appVideo from './assets/videos/app-demo.mp4'
import aboutTeam from './assets/images/about-team.jpg'
import { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom'
import Blog from './pages/Blog'
import CrazyCorner from './pages/CrazyCorner'
import Policies from './pages/Policies'
import Tutorials from './pages/Tutorials'
import NextWave from './pages/NextWave'
import Teams from './pages/Teams'
import ForWorkers from './pages/ForWorkers'
import ForBusinesses from './pages/ForBusinesses'
import HowItWorks from './pages/HowItWorks'
import Faq from './pages/Faq'
import BlogPost from './pages/BlogPost'
import Seo from './components/Seo'
import FounderModal from './components/FounderModal'
import Footer from './components/Footer'

function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState('up')
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 60) {
        setScrollDirection('down')
      } else {
        setScrollDirection('up')
      }
      setLastScrollY(currentScrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return scrollDirection
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/crazy-corner" element={<CrazyCorner />} />
      <Route path="/tutorials" element={<Tutorials />} />
      <Route path="/next-wave" element={<NextWave />} />
      <Route path="/teams" element={<Teams />} />
      <Route path="/for-workers" element={<ForWorkers />} />
      <Route path="/for-businesses" element={<ForBusinesses />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/blog/:id" element={<BlogPost />} />
      <Route path="/admin" element={<Navigate to="/" replace />} />
      <Route path="/policy/:policy" element={<Policies />} />
    </Routes>
  )
}

function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFounderOpen, setIsFounderOpen] = useState(false)
  const scrollDirection = useScrollDirection()
  const navigate = useNavigate()

  const slides = [
    {
      question: 'Why Frenvi?',
      answer: 'Frenvi offers real-world work experience with hourly pay and instant payouts, providing stability and flexibility.',
    },
    {
      question: 'How it works?',
      answer: 'Simply post your task, set your budget, and get matched with skilled helpers in your area. Track progress and pay securely when satisfied.',
    },
    {
      question: 'What is Frenvi?',
      answer: 'Frenvi is a trusted platform for on-demand services — from home repairs to errands, we connect you with reliable helpers.',
    },
  ]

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

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    let cancelled = false
    let timer = null
    const mountJourneys = () => {
      const journey = window.FrenviJourney
      if (!journey || cancelled) return false
      journey.mount('frenvi-doer-journey', journey.doerConfig)
      journey.mount('frenvi-poster-journey', journey.posterConfig)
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

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Frenvi',
    url: 'https://frenvi.co/',
    logo: 'https://frenvi.co/favicon.png',
    description: 'Frenvi connects businesses with workers for hourly jobs, part-time shifts and one-day requirements across India.',
    sameAs: [
      'https://www.youtube.com/@FRENVICO',
      'https://www.facebook.com/Frenvi.co/',
      'https://www.instagram.com/frenvi.co/',
      'https://x.com/FrenviMedia',
      'https://in.pinterest.com/frenvi_/',
      'https://wa.me/917032735095',
    ],
  }

  return (
    <div className="page">
      <Seo
        title="Frenvi — Hourly Jobs & Hiring Platform in India"
        description="Frenvi connects workers with hourly jobs, part-time shifts and one-day gigs across India — cooking, catering, delivery, events and more. Instant payouts for Doers, verified crews for Posters."
        path="/"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, '\\u003c') }}
      />
      <nav className={`navbar ${scrollDirection === 'down' ? 'navbar-hidden' : 'navbar-visible'}`}>
        <input type="checkbox" id="nav-toggle" className="nav-toggle" />
        <div className="nav-left">
          <img src={logo} alt="Frenvi" className="logo-img" onClick={goHome} style={{ cursor: 'pointer' }} />
        </div>
        <ul className="nav-links">
          <li><a href="#" onClick={(e) => { e.preventDefault(); goHome() }}>Home</a></li>
          <li><a href="#" onClick={() => navigate('/blog')}>Blog</a></li>
          <li><a href="#" onClick={() => navigate('/tutorials')}>Tutorials</a></li>
          <li><a href="#" onClick={() => navigate('/next-wave')}>Next Wave</a></li>
          <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToDownload() }}>Download frenvi</a></li>
          <li><a href="#" onClick={(e) => { e.preventDefault(); setIsFounderOpen(true) }}>Ask founder</a></li>
          <li><a href="#" onClick={() => navigate('/crazy-corner')}>Crazy corner</a></li>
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
      <div className="hero">
        <img src={heroImage} alt="Hero" />
        <div className="sliding-section">
          <button className="nav-arrow prev" onClick={prevSlide}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.4 7.4L14 6l-6 6 6 6 1.4-1.4L10.8 12z"/>
            </svg>
          </button>
          <div className="slide-content">
            <h3>{slides[currentIndex].question}</h3>
            <p>{slides[currentIndex].answer}</p>
          </div>
          <button className="nav-arrow next" onClick={nextSlide}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 6L8.6 7.4 13.2 12l-4.6 4.6L10 18l6-6z"/>
            </svg>
          </button>
        </div>
      </div>

      <section className="how-it-works">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Our streamlined process ensures smooth project execution from start to finish</p>
        </div>
        <div className="journey-grid">
          <div id="frenvi-poster-journey" className="journey-col"></div>
          <div id="frenvi-doer-journey" className="journey-col"></div>
        </div>
      </section>

      <section className="download-app" id="download-app">
        <div className="download-content">
          <div className="download-text">
            <h2>Download Frenvi Mobile App</h2>
            <p>Get the full Frenvi experience on your phone. Book services, track progress, and connect with helpers on the go.</p>
            <div className="app-buttons">
              <button className="app-btn" onClick={() => window.open('https://play.google.com/store/apps/details?id=com.frenvi.co', '_blank')} style={{ cursor: 'pointer' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.6 9.49l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.68-.06-.86.22l-1.9 3.29a9.92 9.92 0 0 0-4.42-1c-1.6 0-3.1.37-4.42 1L5.68 5.68c-.18-.28-.57-.37-.86-.22-.3.16-.42.54-.26.85L6.4 9.49A9.99 9.99 0 0 0 2 18h20a9.99 9.99 0 0 0-4.4-8.51zM7.5 15c-.83 0-1.5-.67-1.5-1.5S6.67 12 7.5 12s1.5.67 1.5 1.5S8.33 15 7.5 15zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
                </svg>
                <div className="btn-text">
                  <span>GET IT ON</span>
                  <span>Google Play</span>
                </div>
              </button>
            </div>
          </div>
          <div className="download-image">
            <div className="phone-mockup">
              <div className="punch-hole"></div>
              <video
                src={appVideo}
                autoPlay
                loop
                muted
                playsInline
                className="phone-screen-video"
                onEnded={(e) => {
                  e.target.currentTime = 1
                  e.target.play()
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="founders-talk">
        <div className="founders-content">
          <div className="founder-image">
            <img src={aboutTeam} alt="Founder" className="founder-img" />
          </div>
          <div className="founder-text">
            <h2>Founder's Talk</h2>
            <div className="founder-quote-block">
              <p className="founder-quote">"The world has never been short of talent. It has been short of giving talent a chance.</p>
              <p className="founder-quote">For too long, opportunity has belonged to those with the right connections, the right background and the right introductions.</p>
              <p className="founder-quote">But what if none of that mattered?"</p>
              <p className="founder-name">— Choula S.S.<br />Founder, Frenvi</p>
            </div>
          </div>
        </div>
      </section>

      <FounderModal isOpen={isFounderOpen} onClose={() => setIsFounderOpen(false)} />
      <Footer />
    </div>
  )
}

export default App
