import React, { useState, useEffect } from 'react'

const slides = [
  { id: 1, image: '/assets/hero1.svg', title: 'Shot Blast Paver Blocks', subtitle: 'Extensive Collection of Paver Blocks Colours and Patterns is our USP.' },
  { id: 2, image: '/assets/hero2.svg', title: 'Durable Pavers', subtitle: 'High strength & precision manufacturing.' },
  { id: 3, image: '/assets/hero3.svg', title: 'Landscape Friendly', subtitle: 'Beautiful finishes for walkways and patios.' }
]

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % slides.length), 4500)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="hero">
      <div className="hero-slider">
        {slides.map((s, i) => (
          <div key={s.id} className={`slide ${i === index ? 'active' : ''}`} style={{ backgroundImage: `url(${s.image})` }}>
            <div className="hero-overlay">
              <div className="hero-content container">
                <h1>{s.title}</h1>
                <p className="subtitle">{s.subtitle}</p>
                <a className="btn" href="#products">VIEW MORE</a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="dots container">
        {slides.map((s, i) => (
          <button key={s.id} className={`dot ${i === index ? 'active' : ''}`} onClick={() => setIndex(i)} aria-label={`Go to slide ${i+1}`} />
        ))}
      </div>
    </section>
  )
}
