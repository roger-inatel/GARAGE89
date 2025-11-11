import './Contact.css'

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Entre em Contato</h2>
        <p className="contact-subtitle">
          Quer deixar seu carro impecável? Fale conosco agora!
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📞</div>
              <div className="info-text">
                <h3>Telefone</h3>
                <p>(35) 99904-4829</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">⏰</div>
              <div className="info-text">
                <h3>Horário de Funcionamento</h3>
                <p>
                  Segunda a Sexta: 08h às 18h<br/>
                  Sábado: 08h às 13h<br/>
                  Domingo: Fechado
                </p>
              </div>
            </div>
          </div>

          <div className="contact-cta-box">
            <h3>Solicite seu Orçamento</h3>
            <p>
              Entre em contato pelo WhatsApp e receba um atendimento personalizado. 
              Nossa equipe está pronta para transformar seu veículo!
            </p>
            
            <a 
              href="https://wa.me/5535999044829?text=Olá!%20Gostaria%20de%20fazer%20um%20orçamento%20na%20GARAGE89." 
              target="_blank" 
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              <span className="whatsapp-icon">💬</span>
              <span className="whatsapp-text">
                <strong>Fale no WhatsApp</strong>
                <small>Resposta rápida garantida</small>
              </span>
            </a>

            <div className="social-links">
              <a 
                href="https://www.instagram.com/osny_pereira89/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-link instagram-link"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="currentColor"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>@osny_pereira89</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact