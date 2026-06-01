import { useState } from 'react'
import './Contact.css'

const channels = [
  { icon: '💌', label: 'Email Us', value: 'hello@apnabuddy.com', bg: 'rgba(201,106,66,0.15)' },
  { icon: '📱', label: 'WhatsApp Community', value: '+91 98765 43210', bg: 'rgba(123,174,138,0.15)' },
  { icon: '📍', label: 'Located In', value: 'Pune, Maharashtra, India', bg: 'rgba(212,168,83,0.15)' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="contact">
      <div className="contact-bg" />
      <div className="contact-orb contact-orb-1" />
      <div className="contact-orb contact-orb-2" />
      <div className="contact-orb contact-orb-3" />

      <div className="contact-inner reveal">
        <div className="contact-info">
          <div className="section-label">Get in Touch</div>
          <h2 className="section-title">
            Let's Walk This<br /><em>Journey Together</em>
          </h2>
          <p className="section-desc">
            Whether you seek support, want to contribute, or simply wish to connect —
            our doors are always open with warmth and welcome.
          </p>
          <div className="contact-channels">
            {channels.map((c, i) => (
              <div className="channel" key={i}>
                <div className="channel-icon" style={{ background: c.bg }}>{c.icon}</div>
                <div>
                  <div className="channel-label">{c.label}</div>
                  <div className="channel-value">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-form">
          <div className="form-title">Send Us a Message 🌸</div>
          <div className="form-row">
            <div className="form-group">
              <label>Your Name</label>
              <input type="text" placeholder="What do we call you?" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="your@email.com" />
            </div>
          </div>
          <div className="form-group">
            <label>How can we help?</label>
            <select>
              <option>Seeking Support</option>
              <option>Want to Volunteer</option>
              <option>Partnership</option>
              <option>General Enquiry</option>
            </select>
          </div>
          <div className="form-group">
            <label>Your Message</label>
            <textarea placeholder="Share what's on your heart..." />
          </div>
          <button
            className={`form-submit${submitted ? ' submitted' : ''}`}
            onClick={handleSubmit}
          >
            {submitted ? 'Sent with Love 🌸' : 'Send with Love 💛'}
          </button>
        </div>
      </div>
    </section>
  )
}
