import { useEffect, useState } from 'react'
import './Loader.css'

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(onDone, 400)
          return 100
        }
        return p + 1.5
      })
    }, 40)
    return () => clearInterval(interval)
  }, [onDone])

  return (
    <div className={`loader${progress >= 100 ? ' done' : ''}`}>
      <div className="loader-petals">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="petal"
            style={{
              transform: `rotate(${i * 45}deg)`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
        <div className="loader-dot" />
      </div>
      <div className="loader-brand">Apna Buddy</div>
      <div className="loader-sub">Spreading Kindness, One Step at a Time</div>
      <div className="loader-bar">
        <div className="loader-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
