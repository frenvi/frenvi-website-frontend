import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../App.css'
import logo from '../assets/images/logo.jpg'
import FounderModal from '../components/FounderModal'
import Footer from '../components/Footer'
import Seo from '../components/Seo'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const API_ORIGIN = API.replace(/\/api\/?$/, '')
const assetUrl = (u) => (u && u.startsWith('/uploads') ? API_ORIGIN + u : u)

const PALETTE = ['#FF3B3B', '#FFB400', '#8A4DFF', '#2F6BFF', '#12C26A']

const SOCIAL_ICONS = {
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z"/></svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.23l-4.88-6.38L6.5 22H3.35l7.24-8.28L1.2 2h6.4l4.41 5.83L18.9 2zm-1.1 18h1.73L7.7 3.9H5.85L17.8 20z"/></svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
  ),
  website: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.54-.02 2.79-.02 3.17 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>
  ),
  youtube: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.1 24 18.1 24 12.07z"/></svg>
  ),
  pinterest: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.42 7.63 11.17-.1-.94-.2-2.4.04-3.43.22-.94 1.4-6.02 1.4-6.02s-.36-.72-.36-1.78c0-1.67.97-2.91 2.17-2.91 1.02 0 1.52.77 1.52 1.69 0 1.03-.66 2.57-1 4-.28 1.19.6 2.16 1.77 2.16 2.13 0 3.77-2.25 3.77-5.49 0-2.87-2.06-4.88-5.01-4.88-3.41 0-5.42 2.56-5.42 5.2 0 1.03.4 2.14.89 2.74.1.12.11.22.08.34-.09.37-.29 1.18-.33 1.34-.05.22-.17.27-.4.16-1.5-.7-2.44-2.88-2.44-4.64 0-3.77 2.74-7.24 7.9-7.24 4.15 0 7.37 2.96 7.37 6.92 0 4.13-2.6 7.45-6.21 7.45-1.21 0-2.35-.63-2.74-1.38l-.75 2.84c-.27 1.04-1 2.35-1.49 3.15C9.4 23.8 10.66 24 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0z"/></svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.89 6.99c0 5.46-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.47-8.41"/></svg>
  ),
}

const detectIcon = (url) => {
  const u = (url || '').toLowerCase()
  if (u.includes('linkedin.com')) return 'linkedin'
  if (u.includes('twitter.com') || u.includes('x.com')) return 'twitter'
  if (u.includes('instagram.com')) return 'instagram'
  if (u.includes('facebook.com') || u.includes('fb.com')) return 'facebook'
  if (u.includes('pinterest.com') || u.includes('pin.it')) return 'pinterest'
  if (u.includes('whatsapp.com') || u.includes('wa.me')) return 'whatsapp'
  if (u.includes('github.com')) return 'github'
  if (u.includes('youtube.com') || u.includes('youtu.be')) return 'youtube'
  return 'website'
}

const SocialLinks = ({ social, stop = true }) => {
  const urls = (Array.isArray(social) ? social : Object.values(social || {})).filter(Boolean)
  if (!urls.length) return null
  return (
    <div className="team-social">
      {urls.map((url, i) => {
        const key = detectIcon(url)
        return (
          <a
            key={i}
            href={url}
            target="_blank"
            rel="noreferrer"
            className="social-icon"
            aria-label={key}
            title={key}
            onClick={stop ? (e) => e.stopPropagation() : undefined}
          >
            {SOCIAL_ICONS[key]}
          </a>
        )
      })}
    </div>
  )
}

function Teams() {
  const navigate = useNavigate()
  const [isFounderOpen, setIsFounderOpen] = useState(false)
  const [sections, setSections] = useState([])
  const [selected, setSelected] = useState(null)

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
    Promise.all([
      fetch(`${API}/categories?type=team`).then((r) => (r.ok ? r.json() : [])),
      fetch(`${API}/team-members`).then((r) => (r.ok ? r.json() : [])),
    ])
      .then(([cats, members]) => {
        const list = Array.isArray(cats) ? cats : []
        const mems = Array.isArray(members) ? members : []
        setSections(
          list.map((c) => ({
            ...c,
            members: mems.filter((m) => m.category === c.slug),
          }))
        )
      })
      .catch(() => {})
  }, [])

  return (
    <div className="page teams-shell">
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
              <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z" />
              <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z" />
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

      <main className="policy-page">
        <div className="policy-content teams-page">
          <h1>Our Teams</h1>
          <p className="policy-updated">The people building Frenvi.</p>

          {sections.map((section) => (
            <section key={section._id} className="team-section">
              <h2 className="team-heading">{section.name}</h2>
              <div className="team-grid">
                {section.members.map((m, i) => {
                  const color = PALETTE[(section.members.indexOf(m) + i) % PALETTE.length]
                  return (
                    <article key={m._id} className="team-card team-card-clickable" onClick={() => setSelected({ member: m, section: section.name, color })}>
                      <div className="team-card-media" style={{ background: `linear-gradient(135deg, ${color}2e, ${color}12)` }}>
                        {m.image ? (
                          <img src={assetUrl(m.image)} alt={m.name} className="team-card-photo" />
                        ) : (
                          <span className="team-card-icon" style={{ color }}>{(m.name || '?').charAt(0).toUpperCase()}</span>
                        )}
                      </div>
                      <div className="team-card-body">
                        <h3>{m.name}</h3>
                        <p>{m.role || 'Team member'}</p>
                        <SocialLinks social={m.social} />
                      </div>
                    </article>
                  )
                })}
                {section.members.length === 0 && <p className="team-empty">No members yet</p>}
              </div>
            </section>
          ))}
          {sections.length === 0 && <p className="team-empty">No teams yet.</p>}
        </div>
      </main>

      {selected && (
        <div className="blog-modal-overlay" onClick={() => setSelected(null)}>
          <div className="blog-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="blog-modal-image team-modal-media" style={{ background: `linear-gradient(135deg, ${selected.color}2e, ${selected.color}12)` }}>
              {selected.member.image ? (
                <img src={assetUrl(selected.member.image)} alt={selected.member.name} className="team-modal-photo" />
              ) : (
                <span className="team-modal-initial" style={{ color: selected.color }}>{(selected.member.name || '?').charAt(0).toUpperCase()}</span>
              )}
            </div>
            <div className="blog-modal-body">
              <div className="blog-modal-header">
                <span className="blog-category">{selected.section}</span>
                <span className="blog-date">Frenvi Team</span>
              </div>
              <h2 className="blog-modal-title">{selected.member.name}</h2>
              <div className="blog-modal-meta">
                <span className="blog-author">{selected.member.role || 'Team member'}</span>
              </div>
              <SocialLinks social={selected.member.social} stop={false} />
              <div className="blog-modal-content-text">
                <p>{selected.member.name} is part of the {selected.section} team at Frenvi, working to build the future of local hourly work.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <FounderModal isOpen={isFounderOpen} onClose={() => setIsFounderOpen(false)} />
      <Footer />
    </div>
  )
}

export default Teams
