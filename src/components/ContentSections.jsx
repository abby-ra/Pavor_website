import React from 'react'

export default function ContentSections() {
  return (
    <main>
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat"><div className="number">2500+</div><div className="label">Dealer Networks</div></div>
          <div className="stat"><div className="number">100+</div><div className="label">Employees</div></div>
          <div className="stat"><div className="number">30+</div><div className="label">Product Categories</div></div>
          <div className="stat"><div className="number">2+</div><div className="label">Manufacturing Plants</div></div>
        </div>
      </section>

      <section className="about-section container">
        <div className="about-grid">
          <div className="about-image"><img src="/assets/hero2.svg" alt="Factory" /></div>
          <div className="about-text">
            <h2>Sri Ganapathy Pavers</h2>
            <h3>Leading Paver Block Manufacturers in the Industry</h3>
            <p>
              Sri Ganapathy Pavers has set a benchmarking quality standard and pattern collection range in all over India market. Our state-of-the-art manufacturing process shaped us to be the town's leading Interlock Paver Block Manufacturer.
            </p>
            <a className="btn" href="#products">VIEW MORE</a>
          </div>
        </div>
      </section>

      <section className="products-section container">
        <h2 className="section-title">Our Products</h2>
        <div className="products-flex">
          <div className="products-left">
            <div className="products-title">Paver Blocks</div>
          </div>
          <div className="products-right">
            <div className="products-types-grid">
              {/* Replace these with your real images and types */}
              <div className="products-type-card">
                <img src="/assets/hero1.svg" alt="Normal Paver Blocks" />
                <div className="type-tag">Normal Paver Blocks</div>
              </div>
              <div className="products-type-card">
                <img src="/assets/hero3.svg" alt="Shot Blasted Paver Blocks" />
                <div className="type-tag">Shot Blasted Paver Blocks</div>
              </div>
              <div className="products-type-card">
                <img src="/assets/hero2.svg" alt="Grass/Grid Pavers" />
                <div className="type-tag">Grass / Grid Pavers</div>
              </div>
              <div className="products-type-card">
                <img src="/assets/hero1.svg" alt="Heavy Duty Pavers" />
                <div className="type-tag">Heavy Duty Pavers</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="why-section container">
        <h2 className="section-title">Why choose Ganapathy Pavers?</h2>
        <div className="why-grid">
          {[
            'Durable','Faster Renovation','Weather Resistance','Extensive Collections','Eco-Friendly',
            'Higher Endurance','Easy Maintenance','Anti-Skid','High Load Bearing Capacity','View More'
          ].map((label, i) => (
            <div className="why-item" key={i}>
              <div className={`why-icon ${label==='View More' ? 'cta' : ''}`} aria-hidden="true">
                {/* white ring + inner orange circle */}
                <span className="why-inner" />
                {label === 'View More' ? <span className="why-cta">»</span> : null}
              </div>
              <div className="why-label">{label}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
