import { useEffect, useRef, useState } from 'react'
import './Hero.css'

const HEARTS = ['🌸', '💛', '🕊️', '✨', '🌿', '💜', '☀️', '🌷']

function useCountUp(target, active) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!active) return
    let cur = 0
    const step = target / (1800 / 16)
    const t = setInterval(() => {
      cur = Math.min(cur + step, target)
      setCount(Math.floor(cur))
      if (cur >= target) clearInterval(t)
    }, 16)
    return () => clearInterval(t)
  }, [target, active])
  return count
}

function StatCounter({ target, label, active }) {
  const count = useCountUp(target, active)
  return (
    <div className="stat">
      <div className="stat-num">{count.toLocaleString()}+</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function Hero() {
  const heartsRef = useRef(null)
  const statsRef = useRef(null)
  const [statsVisible, setStatsVisible] = useState(false)

  useEffect(() => {
    // Floating hearts
    const interval = setInterval(() => {
      const container = heartsRef.current
      if (!container) return
      const el = document.createElement('div')
      el.className = 'heart'
      el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)]
      el.style.left = Math.random() * 100 + '%'
      el.style.animationDuration = (4 + Math.random() * 4) + 's'
      el.style.animationDelay = (Math.random() * 2) + 's'
      el.style.fontSize = (0.7 + Math.random() * 0.8) + 'rem'
      container.appendChild(el)
      setTimeout(() => el.remove(), 8000)
    }, 1200)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true) },
      { threshold: 0.5 }
    )
    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="hero" className="hero">
      <div className="hero-bg" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />
      <div className="hearts-container" ref={heartsRef} />

      <div className="hero-content reveal">
        <div className="hero-badge"><span>🌸</span> A Community of Compassion</div>
        <h1 className="hero-title">
          Where <em>Kindness</em> Finds<br />Its True Home
        </h1>
        <p className="hero-desc">
          Apna Buddy is a heartfelt sanctuary where individuals find solace, strength, and
          self-awareness — rooted in compassion, spiritual wisdom, and the transformative
          power of human connection.
        </p>
        <div className="hero-btns">
          <button className="btn-primary" onClick={() => document.getElementById('community')?.scrollIntoView({ behavior: 'smooth' })}>
            Explore Community
          </button>
          <button className="btn-secondary" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
            Our Story
          </button>
        </div>
        <div className="hero-stats" ref={statsRef}>
          <StatCounter target={2000} label="Lives Touched" active={statsVisible} />
          <StatCounter target={150} label="Community Circles" active={statsVisible} />
          <StatCounter target={98} label="% Positive Impact" active={statsVisible} />
        </div>
      </div>
    </section>
  )
}
