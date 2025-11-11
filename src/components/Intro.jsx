import logoCar from '../assets/logos/logo-car.png'
import './Intro.css'

function Intro() {
  return (
    <section id="intro" className="intro">
      <div className="intro-overlay"></div>
      
      <div className="intro-content">
        <div className="intro-logo">
          <img src={logoCar} alt="GARAGE89" />
        </div>
        
        <h1 className="intro-title">
          Transformamos seu carro<br />
          <span className="highlight">em uma obra de arte</span>
        </h1>
        
        <p className="intro-subtitle">
          Estética automotiva premium com tecnologia de ponta<br />
          e atendimento personalizado
        </p>
        
        <div className="intro-buttons">
          <a 
            href="https://wa.me/5535999044829?text=Olá!%20Gostaria%20de%20fazer%20um%20orçamento%20na%20GARAGE89." 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Solicitar Orçamento
          </a>
          <a 
            href="#services" 
            className="btn btn-outline"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('services').scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Nossos Serviços
          </a>
        </div>
      </div>

      <div className="intro-scroll">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}

export default Intro