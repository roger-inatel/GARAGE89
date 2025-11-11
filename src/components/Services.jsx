import './Services.css'

function Services() {
  const services = [
    {
      id: 1,
      icon: '✨',
      title: 'Polimento',
      description: 'Recuperação e revitalização da pintura com técnicas profissionais, removendo riscos, manchas e oxidação.',
      features: ['Remoção de riscos', 'Brilho intenso', 'Proteção UV']
    },
    {
      id: 2,
      icon: '🧼',
      title: 'Higienização',
      description: 'Limpeza profunda interna e externa, eliminando sujeiras, odores e bactérias com produtos especializados.',
      features: ['Limpeza profunda', 'Eliminação de odores', 'Higienização completa']
    },
    {
      id: 3,
      icon: '🛡️',
      title: 'Vitrificação',
      description: 'Proteção avançada com camada de cerâmica que garante durabilidade, brilho prolongado e facilita a limpeza.',
      features: ['Durabilidade de anos', 'Repelente a água', 'Proteção química']
    },
    {
      id: 4,
      icon: '🪟',
      title: 'Insufilm',
      description: 'Aplicação de películas de alta qualidade para proteção solar, privacidade e conforto térmico.',
      features: ['Bloqueio UV', 'Conforto térmico', 'Privacidade']
    },
    {
      id: 5,
      icon: '🎨',
      title: 'PPF',
      description: 'Paint Protection Film - película transparente de alta tecnologia que protege a pintura contra pedras e riscos.',
      features: ['Proteção invisível', 'Auto-regeneração', 'Durabilidade extrema']
    }
  ]

  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Nossos Serviços</h2>
        <p className="services-subtitle">
          Soluções completas em estética automotiva com tecnologia de ponta
        </p>
        
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index}>
                    <span className="feature-check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <a 
                href={`https://wa.me/5535999044829?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20${service.title}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="service-btn"
              >
                Solicitar Orçamento
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services