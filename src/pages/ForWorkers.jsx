import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../App.css'
import logo from '../assets/images/logo.jpg'
import FounderModal from '../components/FounderModal'
import Footer from '../components/Footer'
import Seo from '../components/Seo'
import { VEG_CATERING_ASSESSMENT } from '../data/vegCateringAssessment'

const JOB_CATEGORIES = [
  'Veg Catering',
]

const STEPS = [
  { title: 'Download the Frenvi app', desc: 'Get the app on Google Play and create your Doer profile in minutes.' },
  { title: 'Discover Boons near you', desc: 'Browse hourly and one-day veg catering opportunities for functions, events and small gatherings.' },
  { title: 'Accept and complete the work', desc: 'Pick a Boon that fits your skills and schedule. Start work with a simple OTP.' },
  { title: 'Get paid instantly', desc: 'Finish the job, confirm with the end OTP and receive payment right away.' },
]

function ForWorkers() {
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

  return (
    <div className="page">
      <Seo
        title="Hourly Jobs & Part-Time Work in India"
        description="Find hourly and part-time veg catering jobs across India on Frenvi — functions, events, kitchen crew and daily shifts. Instant payouts, flexible hours."
        path="/for-workers"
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
          <p className="seo-eyebrow">For Workers</p>
          <h1>Hourly Jobs & Part-Time Work Across India</h1>
          <p className="seo-lead">
            Frenvi connects workers with hourly jobs, part-time shifts and one-day gigs —
            from veg catering for functions and events to daily kitchen crew shifts.
            Work on your schedule, get paid instantly.
          </p>
          <div className="seo-cta-row">
            <button className="apply-btn" onClick={() => window.open('https://play.google.com/store/apps/details?id=com.frenvi.co', '_blank')}>
              Download Frenvi — Find Work
            </button>
            <Link to="/for-businesses" className="seo-link">Hiring? Post a Boon →</Link>
          </div>
        </div>
      </section>

      <section className="seo-page seo-alt">
        <div className="seo-container">
          <h2>Veg Catering Work</h2>
          <p>Whether you need a daily income or a flexible side income, Frenvi has veg catering Boons for every skill level:</p>
          <div className="seo-chips">
            {JOB_CATEGORIES.map((c) => <span key={c} className="seo-chip">{c}</span>)}
          </div>
        </div>
      </section>

      <section className="seo-page">
        <div className="seo-container">
          <h2>Veg Catering Skill Assessment</h2>
          <p>
            Every Doer goes through a skill test based on their experience level — Students,
            Freelancers and Self-Employed. Here is what the veg catering assessment covers:
          </p>
          <div className="seo-levels">
            {VEG_CATERING_ASSESSMENT.map((level) => (
              <div className="seo-level" key={level.level}>
                <h3>{level.level} <span>{level.items.length} questions</span></h3>
                {level.items.map((item, i) => (
                  <details className="seo-qa" key={i}>
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="seo-page">
        <div className="seo-container">
          <h2>How Frenvi Works for Doers</h2>
          <div className="seo-steps">
            {STEPS.map((s, i) => (
              <div className="seo-step" key={s.title}>
                <span className="seo-step-num">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <h2>Why Workers Choose Frenvi</h2>
          <ul className="seo-list">
            <li><strong>Hourly & one-day jobs</strong> — pick shifts that fit your day, not the other way around.</li>
            <li><strong>Instant payouts</strong> — get paid as soon as the work is confirmed.</li>
            <li><strong>All skills welcome</strong> — veg catering and kitchen crew work.</li>
            <li><strong>Build your reputation</strong> — completed Boons build a profile that attracts better work.</li>
          </ul>
          <p className="seo-note">
            Ready to start earning? <Link to="/tutorials">Watch the tutorials</Link> to see how Boons work,
            or read <Link to="/blog">our latest updates</Link>.
          </p>
        </div>
      </section>

      <FounderModal isOpen={isFounderOpen} onClose={() => setIsFounderOpen(false)} />
      <Footer />
    </div>
  )
}

export default ForWorkers
