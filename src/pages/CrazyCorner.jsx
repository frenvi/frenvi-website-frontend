import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../App.css'
import logo from '../assets/images/logo.jpg'
import aboutTeam from '../assets/images/about-team.jpg'
import FounderModal from '../components/FounderModal'
import Footer from '../components/Footer'
import Seo from '../components/Seo'

function ApplicationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [resumeFile, setResumeFile] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' })

  if (!isOpen) return null

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleFileChange = (e) => {
    setResumeFile(e.target.files[0])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: '', message: '' })

    try {
      const formDataToSend = new FormData()
      formDataToSend.append('_subject', 'New Crazy Corner Application')
      formDataToSend.append('_captcha', 'false')
      formDataToSend.append('name', formData.name)
      formDataToSend.append('email', formData.email)
      formDataToSend.append('phone', formData.phone)
      formDataToSend.append('message', formData.message)
      if (resumeFile) {
        formDataToSend.append('resume', resumeFile)
      }

      const response = await fetch('https://formsubmit.co/ajax/frenvi.resumes@gmail.com', {
        method: 'POST',
        body: formDataToSend,
      })

      if (response.ok) {
        setSubmitStatus({ type: 'success', message: 'Application submitted successfully!' })
        setFormData({ name: '', email: '', phone: '', message: '' })
        setResumeFile(null)
        setTimeout(() => {
          onClose()
          setSubmitStatus({ type: '', message: '' })
        }, 2000)
      } else {
        throw new Error('Submission failed')
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Failed to submit application. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content application-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        <h2 className="modal-title">Apply for Crazy Corner</h2>
        <form onSubmit={handleSubmit} className="application-form">
          <div className="form-group">
            <label htmlFor="app-name">Full Name</label>
            <input
              type="text"
              id="app-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="app-email">Email</label>
            <input
              type="email"
              id="app-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your email"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="app-phone">Phone Number</label>
            <input
              type="tel"
              id="app-phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Your phone number"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="app-resume">Resume (PDF, DOC, DOCX)</label>
            <input
              type="file"
              id="app-resume"
              name="resume"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              required
            />
            {resumeFile && <p className="file-name">Selected: {resumeFile.name}</p>}
          </div>
          <div className="form-group">
            <label htmlFor="app-message">Message (Optional)</label>
            <textarea
              id="app-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us why you're perfect for this role"
              rows="4"
            ></textarea>
          </div>
          {submitStatus.message && (
            <div className={`form-status ${submitStatus.type}`}>
              {submitStatus.message}
            </div>
          )}
          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>
      </div>
    </div>
  )
}

function CrazyCorner() {
  const navigate = useNavigate()
  const [isFounderOpen, setIsFounderOpen] = useState(false)
  const [isApplicationOpen, setIsApplicationOpen] = useState(false)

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
        title="Crazy Corner — Join the Frenvi Team"
        description="Not ordinary? Neither are we. Send your resume to join the Frenvi team."
        path="/crazy-corner"
      />
      <nav className="navbar">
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

      <section className="crazy-corner">
        <div className="crazy-content">
          <div className="crazy-text-container" style={{ backgroundImage: `url(${aboutTeam})` }}>
            <div className="crazy-text-overlay">
              <h1>Crazy Corner</h1>
              <div className="crazy-text">
                <p className="crazy-quote">"Not ordinary? Neither are we."</p>
                <p className="crazy-quote">"Ready to stand out? Send us your resume today!"</p>
                <p className="crazy-description">We're on the lookout for visionaries who break the mold. If you think differently, act boldly, and bring a fresh perspective to everything you do—this space is for you. At Frenvi, we don't prioritize qualifications; we value your intent and passion to join us. Upload your resume and show us how you're ready to make an impact!</p>
              </div>
              <button className="apply-btn" onClick={() => setIsApplicationOpen(true)}>
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <FounderModal isOpen={isFounderOpen} onClose={() => setIsFounderOpen(false)} />
      <ApplicationModal isOpen={isApplicationOpen} onClose={() => setIsApplicationOpen(false)} />
      <Footer />
    </div>
  )
}

export default CrazyCorner
