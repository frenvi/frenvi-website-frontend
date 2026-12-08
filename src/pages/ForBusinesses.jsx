import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../App.css'
import logo from '../assets/images/logo.jpg'
import FounderModal from '../components/FounderModal'
import Footer from '../components/Footer'
import Seo from '../components/Seo'

const HIRE_CATEGORIES = [
  'Event & Banquet Staff', 'Catering & Kitchen Crew', 'Delivery & Logistics',
  'Retail & Store Support', 'Cleaning & Housekeeping', 'Warehouse & Loading',
  'Promotions & Marketing', 'Driving & Transport', 'Security & Management',
]

const STEPS = [
  { title: 'Post a Boon', desc: 'Describe the job — cooking shift, catering event, delivery run, one-day requirement — set your budget and timing.' },
  { title: 'Get matched with Doers', desc: 'Verified workers near you see your Boon. Your Crew — people who worked with you before — gets first access.' },
  { title: 'Work starts with OTP', desc: 'The Doer arrives, you confirm work start with a simple OTP. Track everything in the app.' },
  { title: 'Confirm & pay', desc: 'Happy with the work? End OTP confirms completion and payment is released instantly.' },
]

function ForBusinesses() {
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
        title="Hire Workers for Hourly & One-Day Jobs in India"
        description="Post a Boon on Frenvi and hire verified workers for hourly shifts, one-day jobs, events, catering and more — across India. Instant payouts for workers, trusted crew for you."
        path="/for-businesses"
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
          <p className="seo-eyebrow">For Businesses</p>
          <h1>Hire Workers for Hourly Jobs & One-Day Requirements</h1>
          <p className="seo-lead">
            Need staff for a catering event, a kitchen shift, a delivery rush or a one-day
            requirement? Post a Boon on Frenvi and get matched with verified Doers —
            or fill it first with your own trusted Crew.
          </p>
          <div className="seo-cta-row">
            <button className="apply-btn" onClick={() => window.open('https://play.google.com/store/apps/details?id=com.frenvi.co', '_blank')}>
              Download Frenvi — Post a Boon
            </button>
            <Link to="/for-workers" className="seo-link">Looking for work? Join as a Doer →</Link>
          </div>
        </div>
      </section>

      <section className="seo-page seo-alt">
        <div className="seo-container">
          <h2>Staff for Any Requirement</h2>
          <p>From restaurant kitchens to banquet halls — hire people for exactly the hours you need:</p>
          <div className="seo-chips">
            {HIRE_CATEGORIES.map((c) => <span key={c} className="seo-chip">{c}</span>)}
          </div>
        </div>
      </section>

      <section className="seo-page">
        <div className="seo-container">
          <h2>How Hiring Works on Frenvi</h2>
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
          <h2>Built for Businesses That Need People Fast</h2>
          <ul className="seo-list">
            <li><strong>Crew first</strong> — your past workers and branch teams see Boons before the open market.</li>
            <li><strong>Bulk posting</strong> — post multiple shifts or large teams in one workflow.</li>
            <li><strong>Weekly & monthly planning</strong> — schedule recurring staffing ahead of time.</li>
            <li><strong>Verified Doers</strong> — skill-tested workers with ratings from real completed jobs.</li>
          </ul>
          <p className="seo-note">
            See what's new: <Link to="/next-wave">Explore the Next Wave features</Link> or
            read <Link to="/blog">product updates</Link>.
          </p>
        </div>
      </section>

      <FounderModal isOpen={isFounderOpen} onClose={() => setIsFounderOpen(false)} />
      <Footer />
    </div>
  )
}

export default ForBusinesses
