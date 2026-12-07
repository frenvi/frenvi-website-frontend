function TimelineModal({ isOpen, onClose }) {
  if (!isOpen) return null

  const timelineItems = [
    {
      year: '2020',
      title: 'Founded',
      description: 'Frenvi was established with a vision to connect people with on-demand services.',
    },
    {
      year: '2021',
      title: 'First Launch',
      description: 'We launched our beta version in select cities with amazing user feedback.',
    },
    {
      year: '2022',
      title: 'Expansion',
      description: 'Expanded to 50 cities and partnered with 1000+ service providers.',
    },
    {
      year: '2023',
      title: 'Series A Funding',
      description: 'Raised $10M in Series A to accelerate growth and platform development.',
    },
    {
      year: '2024',
      title: 'Global Launch',
      description: 'Launched internationally, now serving users across 3 continents.',
    },
  ]

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        <h2 className="modal-title">Our Journey</h2>
        <div className="timeline">
          {timelineItems.map((item, index) => (
            <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TimelineModal
