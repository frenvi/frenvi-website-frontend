import { useState } from 'react'
import { INDUSTRIES } from '../data/designations'

function IndustryCategories() {
  const [open, setOpen] = useState({ [INDUSTRIES[0].name]: true })

  const toggle = (name) => setOpen((prev) => ({ ...prev, [name]: !prev[name] }))

  return (
    <div className="seo-industries">
      {INDUSTRIES.map((ind) => (
        <div className="seo-industry" key={ind.name}>
          <button
            type="button"
            className="seo-industry-btn"
            onClick={() => toggle(ind.name)}
            aria-expanded={!!open[ind.name]}
          >
            <span>{ind.name}</span>
            <span className={`seo-industry-arrow${open[ind.name] ? ' open' : ''}`}>&#9662;</span>
          </button>
          {open[ind.name] && (
            <div className="seo-chips">
              {ind.designations.map((d) => <span key={d} className="seo-chip">{d}</span>)}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default IndustryCategories
