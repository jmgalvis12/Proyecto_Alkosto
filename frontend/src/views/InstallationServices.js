import React from 'react';
import './InstallationServices.css';

const InstallationServices = () => {
  const services = [
    {
      title: "Instalación de Aire Acondicionado",
      description: "Servicio técnico especializado para la instalación de equipos de aire acondicionado",
      icon: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/servicios/icono-aire-acondicionado.webp",
      link: "/servicios/instalacion-aire-acondicionado",
      category: "clima"
    },
    {
      title: "Instalación de Televisores",
      description: "Instalación y configuración profesional de televisores en pared o base",
      icon: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/servicios/icono-tv.webp",
      link: "/servicios/instalacion-televisores",
      category: "entretenimiento"
    },
    {
      title: "Instalación de Electrodomésticos",
      description: "Conexión e instalación de neveras, lavadoras, estufas y más",
      icon: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/servicios/icono-electrodomesticos.webp",
      link: "/servicios/instalacion-electrodomesticos",
      category: "hogar"
    },
    {
      title: "Servicio Técnico",
      description: "Reparación y mantenimiento de equipos electrónicos y electrodomésticos",
      icon: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/servicios/icono-servicio-tecnico.webp",
      link: "/servicios/servicio-tecnico",
      category: "tecnico"
    },
    {
      title: "Instalación de Cocinas Integrales",
      description: "Diseño e instalación completa de cocinas modulares",
      icon: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/servicios/icono-cocinas.webp",
      link: "/servicios/cocinas-integrales",
      category: "hogar"
    },
    {
      title: "Instalación de Calentadores",
      description: "Instalación segura de calentadores de agua a gas y eléctricos",
      icon: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/servicios/icono-calentadores.webp",
      link: "/servicios/instalacion-calentadores",
      category: "clima"
    },
    {
      title: "Servicio de Llantas",
      description: "Cambio, balanceo y alineación de llantas para tu vehículo",
      icon: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/servicios/icono-llantas.webp",
      link: "/servicios/llantas",
      category: "vehiculos"
    },
    {
      title: "Garantía Extendida",
      description: "Protege tu inversión con nuestros planes de garantía extendida",
      icon: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/servicios/icono-garantia.webp",
      link: "/servicios/garantia-extendida",
      category: "garantia"
    }
  ];

  const benefits = [
    {
      title: "Técnicos Certificados",
      description: "Personal capacitado y certificado por las mejores marcas",
      icon: "🔧"
    },
    {
      title: "Garantía de Servicio",
      description: "Respaldamos la calidad de nuestros servicios",
      icon: "✅"
    },
    {
      title: "Disponibilidad Nacional",
      description: "Cobertura en las principales ciudades del país",
      icon: "🌍"
    }
  ];

  return (
    <section className="installation-services">
      <div className="installation-services__container">
        <div className="installation-services__header">
          <h2 className="installation-services__title">
            Servicios de Instalación y Técnicos
          </h2>
          <p className="installation-services__subtitle">
            Confía en nuestros expertos para la instalación y mantenimiento de tus equipos
          </p>
        </div>

        {/* Servicios principales */}
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className={`service-card service-card--${service.category}`}>
              <div className="service-card__icon">
                <img src={service.icon} alt={service.title} loading="lazy" />
              </div>
              <div className="service-card__content">
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__description">{service.description}</p>
                <a href={service.link} className="service-card__link">
                  Solicitar Servicio
                  <span className="service-card__arrow">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Beneficios */}
        <div className="benefits-section">
          <h3 className="benefits-section__title">¿Por qué elegir nuestros servicios?</h3>
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-card__icon">{benefit.icon}</div>
                <h4 className="benefit-card__title">{benefit.title}</h4>
                <p className="benefit-card__description">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="cta-section">
          <div className="cta-section__content">
            <h3>¿Necesitas asesoría personalizada?</h3>
            <p>Contáctanos y te ayudamos a encontrar el servicio ideal para ti</p>
            <div className="cta-section__buttons">
              <a href="/contacto" className="cta-button cta-button--primary">
                Contactar Ahora
              </a>
              <a href="tel:+573001234567" className="cta-button cta-button--secondary">
                📞 Llamar
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstallationServices;