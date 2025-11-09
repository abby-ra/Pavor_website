import React from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ContentSections from './components/ContentSections.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';
import Footer from './components/Footer.jsx';
import { Route, Routes } from 'react-router-dom';
import Products from './pages/Products.jsx';

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/products" element={<Products />} />
      </Routes>
      <ContentSections />
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

