import './About.css'
import studioImage from '../assets/studio.png'  // Importando a imagem

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Sobre a GARAGE89</h2>
        
        <div className="about-content">
          <div className="about-text">
            <h3>Excelência em Estética Automotiva</h3>
            <p>
              A <strong>GARAGE89</strong> nasceu da paixão por automóveis e do compromisso 
              com a perfeição. Somos um estúdio automotivo premium especializado em 
              transformar veículos através de técnicas avançadas e produtos de alta qualidade.
            </p>
            <p>
              Nossa equipe é formada por profissionais altamente qualificados, que aliam 
              <strong> experiência técnica</strong>, <strong>tecnologia de ponta</strong> e 
              <strong> atenção aos detalhes</strong> para entregar resultados que superam 
              expectativas.
            </p>
            <p>
              Cada projeto é tratado de forma única e personalizada, porque entendemos que 
              seu veículo merece cuidados especiais. Da higienização profunda à proteção 
              avançada de pintura, cuidamos de cada detalhe com dedicação absoluta.
            </p>
            
            <div className="about-features">
              <div className="feature-item">
                <div className="feature-icon">🏆</div>
                <div className="feature-text">
                  <h4>Profissionalismo</h4>
                  <p>Equipe certificada e experiente</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">⚙️</div>
                <div className="feature-text">
                  <h4>Tecnologia</h4>
                  <p>Equipamentos de última geração</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">✨</div>
                <div className="feature-text">
                  <h4>Qualidade</h4>
                  <p>Produtos premium importados</p>
                </div>
              </div>
              
              <div className="feature-item">
                <div className="feature-icon">🎯</div>
                <div className="feature-text">
                  <h4>Personalização</h4>
                  <p>Atendimento sob medida</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <img 
              src={studioImage} 
              alt="Estúdio GARAGE89" 
              className="studio-photo"
            />
            <div className="image-decoration"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About