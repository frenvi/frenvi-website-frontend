import { useState } from 'react'

function FounderModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    question: '',
    visibility: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' })

  if (!isOpen) return null

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: '', message: '' })

    const visibilityLabel = formData.visibility === 'public'
      ? 'Public — founder may share my name and question'
      : 'Private — founder will not reveal my name'

    try {
      const formDataToSend = new FormData()
      formDataToSend.append('_subject', 'New Founder Question')
      formDataToSend.append('_captcha', 'false')
      formDataToSend.append('name', formData.name)
      formDataToSend.append('email', formData.email)
      formDataToSend.append('question', formData.question)
      formDataToSend.append('visibility', visibilityLabel)

      const response = await fetch('https://formsubmit.co/ajax/choula.frenvi@gmail.com', {
        method: 'POST',
        body: formDataToSend,
      })

      if (!response.ok) throw new Error('Submission failed')

      setSubmitStatus({ type: 'success', message: 'Your question has been sent to the founder!' })
      setFormData({ name: '', email: '', question: '', visibility: '' })
      setTimeout(() => {
        onClose()
        setSubmitStatus({ type: '', message: '' })
      }, 2000)
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Failed to send your question. Please try again.' })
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
        <h2 className="modal-title">Ask Founder</h2>
        <form onSubmit={handleSubmit} className="application-form">
          <div className="form-group">
            <label htmlFor="founder-name">Your Name</label>
            <input
              type="text"
              id="founder-name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="founder-email">Your Email</label>
            <input
              type="email"
              id="founder-email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your email address"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="founder-question">Your Question</label>
            <textarea
              id="founder-question"
              name="question"
              value={formData.question}
              onChange={handleChange}
              placeholder="What would you like to ask the founder?"
              rows="4"
              required
            ></textarea>
          </div>
          <div className="form-group">
            <label>
              How should the founder handle your question?
              <span className="info-icon-wrapper">
                <svg className="info-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="16" x2="12" y2="12"/>
                  <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
                <span className="info-tooltip">
                  Choosing an option is required — it tells the founder how you want your question handled:<br/><br/>
                  <strong>I don't mind being public</strong> — the founder may share your name and question publicly (e.g., in a post or video).<br/><br/>
                  <strong>I prefer being private</strong> — the founder will answer your question without revealing your name.
                </span>
              </span>
            </label>
            <div className="visibility-options">
              <label className={`visibility-option ${formData.visibility === 'public' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="visibility"
                  value="public"
                  checked={formData.visibility === 'public'}
                  onChange={handleChange}
                  required
                />
                <span>I don't mind being public</span>
              </label>
              <label className={`visibility-option ${formData.visibility === 'private' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="visibility"
                  value="private"
                  checked={formData.visibility === 'private'}
                  onChange={handleChange}
                  required
                />
                <span>I prefer being private</span>
              </label>
            </div>
          </div>
          {submitStatus.message && (
            <div className={`form-status ${submitStatus.type}`}>
              {submitStatus.message}
            </div>
          )}
          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send to Founder'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default FounderModal
