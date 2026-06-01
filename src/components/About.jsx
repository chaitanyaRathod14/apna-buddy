import './About.css'

const values = [
  { icon: '🕊️', label: 'Compassion First' },
  { icon: '🌟', label: 'Spiritual Wisdom' },
  { icon: '🤝', label: 'Genuine Support' },
  { icon: '🌿', label: 'Personal Growth' },
  { icon: '☀️', label: 'Positivity & Hope' },
  { icon: '💬', label: 'Open Conversations' },
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-grid reveal">
        <div className="about-visual">
          <div className="about-card">
            <div className="about-card-quote">
              "Kindness and compassion can transform lives — one conversation at a time."
            </div>
            <div className="about-card-author">— Apna Buddy Founding Vision</div>
          </div>
          <div className="about-float about-float-1">🌱 Growing Together</div>
          <div className="about-float about-float-2">💛 1000+ Conversations</div>
        </div>

        <div className="about-text">
          <div className="section-label">Our Story</div>
          <h2 className="section-title">
            Born from <em>Heart,</em><br />Built with Purpose
          </h2>
          <p className="section-desc">
            Apna Buddy was founded as a heartfelt community initiative — a safe space where
            people can navigate challenges, embrace personal growth, and find genuine
            companionship on their journey to well-being.
          </p>
          <div className="values-grid">
            {values.map((v, i) => (
              <div className="value-chip" key={i}>
                <span className="chip-icon">{v.icon}</span>
                {v.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
