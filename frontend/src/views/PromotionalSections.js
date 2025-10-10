import React from 'react';
import './PromotionalSections.css';

const PromotionalSections = () => {
  const promotionalSections = [
    {
      id: 1,
      title: "Destacados de hoy",
      subtitle: "Las mejores ofertas del día",
      image: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2025/home/logo--expo.webp",
      link: "/ofertas",
      type: "featured"
    },
    {
      id: 2,
      title: "Celulares con descuentos inmejorables",
      subtitle: "Los últimos modelos a precios increíbles",
      image: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/categorias/celulares.webp",
      link: "/celulares/smartphones/c/BI_101_ALKOS",
      type: "category",
      buttonText: "Ver todo"
    },
    {
      id: 3,
      title: "Computadores a los mejores precios",
      subtitle: "Portátiles, escritorio y accesorios",
      image: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/categorias/computadores.webp",
      link: "/computadores-tablet/computadores-portatiles/c/BI_104_ALKOS",
      type: "category",
      buttonText: "Ver todo"
    },
    {
      id: 4,
      title: "TV y Audio con ofertas imperdibles",
      subtitle: "Smart TV, parlantes y más",
      image: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/categorias/tv-audio.webp",
      link: "/tv/smart-tv/c/BI_120_ALKOS",
      type: "category",
      buttonText: "Ver todo"
    },
    {
      id: 5,
      title: "Electrodomésticos para facilitar tu vida",
      subtitle: "Electrodomésticos de última tecnología para tu hogar a precios bajos",
      image: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/categorias/electrodomesticos.webp",
      link: "/electrodomesticos/c/BI_ELHO_ALKOS",
      type: "category",
      buttonText: "Ver todo"
    },
    {
      id: 6,
      title: "Kombos",
      subtitle: "Combina productos y ahorra más",
      image: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2025/home/ak-titulo-navidad-carousel-2025.webp",
      link: "/combos",
      type: "special"
    },
    {
      id: 7,
      title: "Llantas y deportes: con promociones inigualables",
      subtitle: "Todo para tu auto y tu deporte favorito",
      image: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/categorias/llantas-deportes.webp",
      link: "/llantas/c/BI_LLAN_ALKOS",
      type: "category",
      buttonText: "Ver todo"
    },
    {
      id: 8,
      title: "Lo mejor en videojuegos y más",
      subtitle: "Consolas, juegos y accesorios gaming",
      image: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/categorias/videojuegos.webp",
      link: "/videojuegos/c/BI_VIJU_ALKOS",
      type: "category",
      buttonText: "Ver todo"
    },
    {
      id: 9,
      title: "Estrena en tu hogar",
      subtitle: "Muebles, decoración y más para tu casa",
      image: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/categorias/hogar.webp",
      link: "/hogar/c/BI_HOGA_ALKOS",
      type: "category",
      buttonText: "Ver todo"
    },
    {
      id: 10,
      title: "Lo mejor para tu decoración en esta Navidad",
      subtitle: "Todo lo que necesitas para las fiestas",
      image: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/categorias/navidad.webp",
      link: "/navidad/c/BI_NAVI_ALKOS",
      type: "seasonal",
      buttonText: "Ver todo"
    }
  ];

  return (
    <div className="promotional-sections">
      <div className="promotional-sections__container">
        {promotionalSections.map((section) => (
          <section key={section.id} className={`promotional-section promotional-section--${section.type}`}>
            <div className="promotional-section__content">
              <div className="promotional-section__text">
                <h2 className="promotional-section__title">{section.title}</h2>
                {section.subtitle && (
                  <p className="promotional-section__subtitle">{section.subtitle}</p>
                )}
                {section.buttonText && (
                  <a href={section.link} className="promotional-section__button">
                    {section.buttonText}
                  </a>
                )}
              </div>
              <div className="promotional-section__image">
                <a href={section.link}>
                  <img src={section.image} alt={section.title} />
                </a>
              </div>
            </div>
          </section>
        ))}
        
        {/* Sección especial de Hiperofertas */}
        <section className="promotional-section promotional-section--hiperofertas">
          <div className="promotional-section__content">
            <div className="promotional-section__text">
              <img 
                src="https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/assets/c-hiperofertas.webp" 
                alt="Hiperofertas"
                className="hiperofertas-logo"
              />
            </div>
            <div className="promotional-section__image">
              <a href="/ofertas/c/ofertas">
                <img 
                  src="https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/assets/hiperofertas-banner.webp" 
                  alt="Hiperofertas banner" 
                />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PromotionalSections;