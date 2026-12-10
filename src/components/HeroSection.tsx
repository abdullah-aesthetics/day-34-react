import type { HeroContent } from '../data/content'

interface HeroSectionProps {
  content: HeroContent // an object passed as one prop
}

// Data for the little chart in the illustration
const chartBars = [
  { day: 'Mon', height: 45 },
  { day: 'Tue', height: 70 },
  { day: 'Wed', height: 55 },
  { day: 'Thu', height: 85 },
  { day: 'Fri', height: 65 },
  { day: 'Sat', height: 95 },
  { day: 'Sun', height: 75 },
]

function HeroSection({ content }: HeroSectionProps) {
  // Destructuring: take the values out of the object once
  const { heading, description, primaryButton, secondaryButton } = content

  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow">New · Orbitly 2.0 is here</p>
          <h1>{heading}</h1>
          <p className="hero-description">{description}</p>

          <div className="hero-buttons">
            <a className="button button-primary" href="#get-started">
              {primaryButton}
            </a>
            <a className="button button-secondary" href="#features">
              {secondaryButton}
            </a>
          </div>
        </div>

        {/* A simple illustration of the product, built with HTML and CSS */}
        <div className="hero-visual" aria-hidden="true">
          <div className="mock-window">
            <div className="mock-bar">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="mock-body">
              <div className="mock-cards">
                <div className="mock-card">
                  <small>Open tasks</small>
                  <strong>24</strong>
                </div>
                <div className="mock-card">
                  <small>Done today</small>
                  <strong>12</strong>
                </div>
                <div className="mock-card">
                  <small>On track</small>
                  <strong>92%</strong>
                </div>
              </div>

              <div className="mock-chart">
                {chartBars.map((bar) => (
                  <div className="mock-bar-item" key={bar.day}>
                    <div className="mock-bar-fill" style={{ height: `${bar.height}%` }}></div>
                    <span>{bar.day}</span>
                  </div>
                ))}
              </div>

              <div className="mock-task">
                <span className="mock-dot"></span>
                <span className="mock-line"></span>
              </div>
              <div className="mock-task">
                <span className="mock-dot mock-dot-done"></span>
                <span className="mock-line mock-line-short"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
