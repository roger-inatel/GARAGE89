import { useState, useEffect } from 'react'
import logoMain from '../assets/logos/logo-main.png'
import './Header.css'

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMenuOpen(false)
    }
  }

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-content">
        <div className="logo" onClick={() => scrollToSection('intro')}>
          <img src={logoMain} alt="GARAGE89 - Estúdio Automotivo" />
        </div>

        <nav className={`nav ${menuOpen ? 'active' : ''}`}>
          <ul>
            <li><a onClick={() => scrollToSection('intro')}>Início</a></li>
            <li><a onClick={() => scrollToSection('about')}>Sobre</a></li>
            <li><a onClick={() => scrollToSection('services')}>Serviços</a></li>
            <li><a onClick={() => scrollToSection('gallery')}>Galeria</a></li>
            <li><a onClick={() => scrollToSection('contact')}>Contato</a></li>
          </ul>
          <a 
            href="https://wa.me/5535999044829?text=Olá!%20Gostaria%20de%20fazer%20um%20orçamento%20na%20GARAGE89." 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary nav-btn"
          >
            WhatsApp
          </a>
        </nav>

        <button 
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Header