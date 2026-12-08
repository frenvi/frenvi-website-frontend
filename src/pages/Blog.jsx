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

const fallbackPosts = [
  {
    id: 1,
    title: 'How Frenvi is Revolutionizing Hourly Work',
    excerpt: 'Discover how our platform is connecting talented individuals with flexible work opportunities in Hyderabad.',
    content: `Frenvi has been making waves in the gig economy since our launch in November 2023. Our platform is designed to bridge the gap between skilled workers and businesses that need flexible, on-demand talent.

Our innovative approach focuses on three core pillars: instant payouts, flexible scheduling, and skill-based matching. We've helped over 10,000 workers find meaningful employment while enabling businesses to access quality talent without long-term commitments.

What sets us apart is our commitment to fair pay and transparent processes. Every worker on our platform receives competitive hourly rates, and businesses get access to pre-vetted professionals who are ready to work immediately.

As we continue to grow, we're expanding to new cities and industries, bringing our vision of democratizing work opportunities to more people every day.`,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop',
    date: '2024-12-01',
    category: 'Company',
    author: 'Choula S.S.',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'Tips for Finding the Perfect Gig',
    excerpt: 'Learn how to maximize your earnings and find work that matches your skills and schedule.',
    content: `Finding the right gig can transform your work-life balance and boost your income. Here are our top tips for success on the Frenvi platform:

1. Complete Your Profile: Workers with complete profiles receive 3x more job offers. Add your skills, experience, and availability.

2. Be Responsive: Respond to job offers quickly. Businesses value prompt communication.

3. Build Your Reputation: Deliver quality work and maintain high ratings to unlock premium opportunities.

4. Stay Flexible: Be open to different types of work. Variety can lead to new skills and better earnings.

5. Track Your Earnings: Use our dashboard to monitor your income and identify peak earning times.`,
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop',
    date: '2024-11-25',
    category: 'Tips',
    author: 'Frenvi Team',
    readTime: '3 min read',
  },
  {
    id: 3,
    title: 'Business Owners: Why Use Frenvi?',
    excerpt: 'See how Frenvi helps businesses find reliable, skilled workers on demand with instant payouts.',
    content: `Running a business is challenging enough without worrying about staffing. Frenvi solves this by providing instant access to qualified, vetted workers when you need them most.

Our platform offers:

• Flexible Staffing: Scale your workforce up or down based on demand
• Quality Assurance: Every worker is background-checked and skill-verified
• Cost Efficiency: Pay only for the hours you need, no long-term commitments
• Instant Payouts: Workers get paid immediately, ensuring motivation and retention

Businesses using Frenvi report 40% faster hiring times and 25% reduction in staffing costs. Whether you need temporary help for a busy season or specialized skills for a project, we've got you covered.

Join hundreds of businesses already benefiting from our platform's efficiency and reliability.`,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=400&fit=crop',
    date: '2024-11-20',
    category: 'Business',
    author: 'Frenvi Team',
    readTime: '4 min read',
  },
  {
    id: 4,
    title: 'Our Mission: Removing Barriers to Opportunity',
    excerpt: 'Read about our vision to create a world where talent matters more than connections.',
    content: `"The world has never been short of talent. It has been short of giving talent a chance." This belief drives everything we do at Frenvi.

Too often, opportunity is reserved for those with the right connections, background, or introductions. We believe this is fundamentally wrong. Skills and dedication should be the only requirements for success.

Frenvi was founded to challenge this reality. We're building a platform where anyone can showcase their abilities, find work that matches their skills, and earn with dignity.

Our mission extends beyond just connecting workers and businesses. We're creating an ecosystem that values merit, promotes fairness, and opens doors for those who deserve them.

Every day, we're working to remove barriers and create a more equitable future for work.`,
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=400&fit=crop',
    date: '2024-11-15',
    category: 'Company',
    author: 'Choula S.S.',
    readTime: '6 min read',
  },
]

function Blog() {
  const navigate = useNavigate()
  const [isFounderOpen, setIsFounderOpen] = useState(false)
  const [selectedPost, setSelectedPost] = useState(null)
  const [posts, setPosts] = useState([])

  useEffect(() => {
    fetch(`${API}/blogs`)
      .then((r) => {
        if (!r.ok) throw new Error('API error')
        return r.json()
      })
      .then((data) => {
        if (Array.isArray(data)) setPosts(data)
      })
      .catch(() => setPosts(fallbackPosts))
  }, [])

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
        title="Blog — Frenvi Updates & Stories"
        description="Latest updates, stories and news from Frenvi — the hourly work platform connecting workers and businesses across India."
        path="/blog"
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

      <section className="blog-section">
        <div className="blog-header">
          <h1>Our Blog</h1>
          <p>Latest insights, tips, and stories from the Frenvi team</p>
        </div>
        <div className="blog-grid">
          {posts.map((post) => (
            <article key={post._id || post.id} className="blog-card" onClick={() => setSelectedPost(post)}>
              <div className="blog-card-image">
                <img src={assetUrl(post.image)} alt={post.title} />
              </div>
              <div className="blog-card-content">
                <div className="blog-card-header">
                  <span className="blog-category">{post.category}</span>
                  <span className="blog-date">{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <h2 className="blog-title">{post.title}</h2>
                <p className="blog-excerpt">{post.excerpt}</p>
                <div className="blog-footer">
                  <span className="blog-author">By {post.author}</span>
                  <span className="blog-readmore">Read More →</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedPost && (
        <div className="blog-modal-overlay" onClick={() => setSelectedPost(null)}>
          <div className="blog-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPost(null)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
            <div className="blog-modal-image">
              <img src={assetUrl(selectedPost.image)} alt={selectedPost.title} />
            </div>
            <div className="blog-modal-body">
              <div className="blog-modal-header">
                <span className="blog-category">{selectedPost.category}</span>
                <span className="blog-date">{new Date(selectedPost.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <h2 className="blog-modal-title">{selectedPost.title}</h2>
              <div className="blog-modal-meta">
                <span className="blog-author">By {selectedPost.author}</span>
                <span className="blog-readtime">{selectedPost.readTime}</span>
              </div>
              <div className="blog-modal-content-text">
                {selectedPost.content.split('\n\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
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

export default Blog
