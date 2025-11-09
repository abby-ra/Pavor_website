import React from 'react'

export default function FloatingWhatsApp() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <>
      <a className="floating-whatsapp" href="https://wa.me/919999999999" target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <img src="/assets/whatsapp.svg" alt="WhatsApp" />
      </a>

      <button className="scroll-top" onClick={scrollTop} aria-label="Back to top">
        <span>^</span>
      </button>
    </>
  )
}
