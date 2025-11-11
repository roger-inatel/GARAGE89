import { useState, useMemo } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import './Gallery.css'

import envelopamentoImg from '../assets/envelopamento.png'
import higienizacaoImg from '../assets/higienizacao.png'
import polimentoImg from '../assets/polimento.png'
import vitrificacaoImg from '../assets/vitrificacao.png'

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all')

  // Uma foto de cada serviço
  const allImages = [
    { 
      id: 1, 
      category: 'polimento', 
      src: polimentoImg, 
      title: 'Polimento Técnico', 
      subtitle: 'Restauração Completa',
      alt: 'Polimento técnico automotivo - Carro Honda vermelho'
    },
    { 
      id: 2, 
      category: 'vitrificacao', 
      src: vitrificacaoImg, 
      title: 'Vitrificação Premium', 
      subtitle: 'Proteção Cerâmica',
      alt: 'Vitrificação cerâmica - Audi A4 branco'
    },
    { 
      id: 3, 
      category: 'envelopamento', 
      src: envelopamentoImg, 
      title: 'Envelopamento Premium', 
      subtitle: 'Transformação Total',
      alt: 'Envelopamento automotivo - Moto roxa personalizada'
    },
    { 
      id: 4, 
      category: 'higienizacao', 
      src: higienizacaoImg, 
      title: 'Higienização Profunda', 
      subtitle: 'Limpeza Completa',
      alt: 'Higienização profunda de estofados automotivos'
    },
  ]

  const filters = [
    { id: 'all', name: 'Todos' },
    { id: 'polimento', name: 'Polimento' },
    { id: 'vitrificacao', name: 'Vitrificação' },
    { id: 'envelopamento', name: 'Envelopamento' },
    { id: 'higienizacao', name: 'Higienização' }
  ]

  // Filtrar imagens com useMemo para otimização
  const filteredImages = useMemo(() => {
    return activeFilter === 'all' 
      ? allImages 
      : allImages.filter(img => img.category === activeFilter)
  }, [activeFilter])

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <h2 className="section-title">Galeria de Resultados</h2>
        <p className="gallery-subtitle">
          Confira a transformação que realizamos em cada veículo
        </p>

        {/* Filtros */}
        <div className="gallery-filters">
          {filters.map(filter => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Carrossel Unificado */}
        <div className="gallery-carousel">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={25}
            slidesPerView={3}
            navigation
            pagination={{ 
              clickable: true,
              dynamicBullets: true 
            }}
            loop={filteredImages.length > 3}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 15
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 20
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 25
              }
            }}
            className="gallery-swiper"
          >
            {filteredImages.map((image) => (
              <SwiperSlide key={image.id}>
                <figure className="gallery-card">
                  <div className="gallery-image-wrapper">
                    <img 
                      src={image.src} 
                      alt={image.alt}
                      loading="lazy"
                      className="gallery-image"
                    />
                  </div>
                  <figcaption className="gallery-caption">
                    <h3>{image.title}</h3>
                    <p>{image.subtitle}</p>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* CTA */}
        <div className="gallery-cta">
          <p>Quer ver seu carro com esse resultado?</p>
          <a 
            href="https://wa.me/5535999044829?text=Olá!%20Vi%20a%20galeria%20e%20gostaria%20de%20fazer%20um%20orçamento." 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Solicitar Orçamento Agora
          </a>
        </div>
      </div>
    </section>
  )
}

export default Gallery