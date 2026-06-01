import './Community.css'

const pillars = [
  {
    icon: '🌸',
    title: 'Meaningful Conversations',
    text: 'Safe, judgment-free circles where authentic dialogue creates deep connections and lasting healing.',
    glowColor: 'rgba(201,106,66,0.6)',
  },
  {
    icon: '📖',
    title: 'Guidance & Resources',
    text: 'Curated wisdom, spiritual insights, and practical tools to help you navigate life\'s challenges with grace.',
    glowColor: 'rgba(212,168,83,0.6)',
  },
  {
    icon: '✨',
    title: 'Collective Growth',
    text: 'Together we rise — celebrating every milestone, supporting every struggle, and growing as one community.',
    glowColor: 'rgba(123,174,138,0.6)',
  },
]

const stories = [
  {
    text: '"Apna Buddy gave me the courage to face my darkest days. The warmth here is unlike anything I\'ve ever experienced."',
    name: 'Priya S.',
    location: 'Mumbai, India',
    initial: 'P',
  },
  {
    text: '"A true safe space. I found not just support, but a family that genuinely cares about my well-being and growth."',
    name: 'Rahul M.',
    location: 'Pune, India',
    initial: 'R',
  },
  {
    text: '"The spiritual wisdom shared here helped me rediscover myself. Apna Buddy is truly a gift to this world."',
    name: 'Anjali K.',
    location: 'Delhi, India',
    initial: 'A',
  },
]

export default function Community() {
  return (
    <section id="community" className="community">
      <div className="comm-header reveal">
        <div className="section-label" style={{ color: 'var(--gold)' }}>Our Community</div>
        <h2 className="section-title" style={{ color: 'var(--cream)' }}>
          A Space Where You <em className="gold-em">Belong</em>
        </h2>
        <p className="section-desc" style={{ color: 'rgba(253,248,242,0.6)' }}>
          Three pillars that make Apna Buddy a truly transformative community experience.
        </p>
      </div>

      <div className="pillars reveal">
        {pillars.map((p, i) => (
          <div className="pillar" key={i}>
            <div className="pillar-glow" style={{ background: `radial-gradient(circle,${p.glowColor},transparent)` }} />
            <div className="pillar-icon">{p.icon}</div>
            <div className="pillar-title">{p.title}</div>
            <p className="pillar-text">{p.text}</p>
          </div>
        ))}
      </div>

      <div className="stories reveal">
        {stories.map((s, i) => (
          <div className="story" key={i}>
            <div className="story-stars">★★★★★</div>
            <p className="story-text">{s.text}</p>
            <div className="story-author">
              <div className="story-avatar">{s.initial}</div>
              <div>
                <div className="story-name">{s.name}</div>
                <div className="story-loc">{s.location}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
