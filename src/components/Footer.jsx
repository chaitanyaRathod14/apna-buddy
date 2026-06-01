import './Footer.css'

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">Apna<span>Buddy</span></div>
            <p>A heartfelt community rooted in kindness, compassion, and the transformative power of human connection.</p>
          </div>
          <div className="footer-links">
            <h4>Navigate</h4>
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#community">Community</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Values</h4>
            <ul>
              <li><a href="#">Compassion</a></li>
              <li><a href="#">Spiritual Growth</a></li>
              <li><a href="#">Positivity</a></li>
              <li><a href="#">Well-being</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Apna Buddy. Made with 💛 for a kinder world.</p>
          <div className="socials">
            <a className="social-btn" href="#">🌸</a>
            <a className="social-btn" href="#">💬</a>
            <a className="social-btn" href="#">📸</a>
            <a className="social-btn" href="#">🐦</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
