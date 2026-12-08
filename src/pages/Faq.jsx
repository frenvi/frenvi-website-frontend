import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import '../App.css'
import logo from '../assets/images/logo.jpg'
import FounderModal from '../components/FounderModal'
import Footer from '../components/Footer'
import Seo from '../components/Seo'

const FAQS = [
  {
    q: 'What is Frenvi?',
    a: 'Frenvi is a platform that connects people who need workers (Posters — businesses, event managers, households) with people looking for work (Doers). Work is organised as Boons — hourly shifts, one-day jobs and short-term requirements across categories like cooking, catering, delivery, events and more.',
  },
  {
    q: 'What is a Boon?',
    a: 'A Boon is a work requirement posted on Frenvi — an hourly shift, a one-day job, or a short-term staffing need. Posters describe the work and budget; Doers discover Boons near them and accept the ones that fit their skills.',
  },
  {
    q: 'How do workers find hourly jobs on Frenvi?',
    a: 'Download the Frenvi app, complete your Doer profile with your skills, and browse Boons posted by businesses near you. Accept a Boon, reach the workplace, confirm work start with an OTP, and get paid as soon as the work is confirmed.',
  },
  {
    q: 'How do businesses hire workers on Frenvi?',
    a: 'Post a Boon describing the job — cooking shift, catering crew, delivery run, event staff — set your budget and timing. Verified Doers see it instantly, and your Crew (past workers and branch teams) gets first access.',
  },
  {
    q: 'How does payment work?',
    a: 'Work is confirmed at both ends with OTPs — a start OTP when work begins and an end OTP on completion. Once confirmed, payment is processed for the Doer right away.',
  },
  {
    q: 'What kinds of jobs are available?',
    a: 'Boons span many categories — cooking and kitchen work, catering and events, delivery and logistics, retail, cleaning, warehouse work, driving, promotions, photography and more. New categories keep getting added.',
  },
  {
    q: 'Is Frenvi available across India?',
    a: 'Frenvi is built for hourly work across India. Check the app for Boons live in your city — new cities are added regularly.',
  },
  {
    q: 'Is there a cost to join Frenvi?',
    a: 'Doers can join and start discovering Boons for free. Posters post Boons and pay for the work completed. Check the app for the latest pricing details.',
  },
]

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

function Faq() {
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
        title="FAQ — Hourly Jobs, Boons & Frenvi Explained"
        description="Answers about Frenvi: what is a Boon, how hourly jobs work, how businesses hire workers, payments, categories and availability across India."
        path="/faq"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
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
          <p className="seo-eyebrow">FAQ</p>
          <h1>Frequently Asked Questions</h1>
          <p className="seo-lead">
            Everything about hourly jobs, Boons, hiring and payments on Frenvi.
          </p>
          <div className="faq-list">
            {FAQS.map((f) => (
              <details key={f.q} className="faq-item">
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <div className="seo-cta-row">
            <Link to="/how-it-works" className="seo-link">See how it works →</Link>
            <Link to="/for-workers" className="seo-link">Find work →</Link>
            <Link to="/for-businesses" className="seo-link">Hire workers →</Link>
          </div>
        </div>
      </section>

      <FounderModal isOpen={isFounderOpen} onClose={() => setIsFounderOpen(false)} />
      <Footer />
    </div>
  )
}

export default Faq
