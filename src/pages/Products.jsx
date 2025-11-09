import React from 'react';

export default function Products() {
  return (
    <div className="products-page">
      <header className="products-header">
        <img
          src="/assets/products-header.jpg"
          alt="Paver Block Header"
          className="header-image"
        />
        <h1>Paver Blocks</h1>
      </header>

      <nav className="breadcrumb">
        <a href="/">Home</a> &gt; <span>Paver Blocks</span>
      </nav>

      <section className="products-main">
        <div className="products-left">
          <div className="products-title">Paver Blocks</div>
        </div>
        <div className="products-right">
          <div className="products-grid">
            <div className="product-card">
              <img src="/assets/normal-paver.jpg" alt="Normal Paver Blocks" />
              <div className="product-tag">Normal Paver Blocks</div>
            </div>
            <div className="product-card">
              <img src="/assets/shot-blasted-paver.jpg" alt="Shot Blasted Paver Blocks" />
              <div className="product-tag">Shot Blasted Paver Blocks</div>
            </div>
            <div className="product-card">
              <img src="/assets/grass-grid-paver.jpg" alt="Grass/Grid Pavers" />
              <div className="product-tag">Grass / Grid Pavers</div>
            </div>
            <div className="product-card">
              <img src="/assets/heavy-duty-paver.jpg" alt="Heavy Duty Pavers" />
              <div className="product-tag">Heavy Duty Pavers</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}