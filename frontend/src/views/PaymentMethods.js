import React from 'react';
import './PaymentMethods.css';

const PaymentMethods = () => {
  const paymentMethods = [
    // Tarjetas de crédito
    {
      name: "Mastercard",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-mastercard.webp",
      category: "creditCards"
    },
    {
      name: "Visa",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-visa.webp",
      category: "creditCards"
    },
    {
      name: "Dinners Club",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-dinners-club.webp",
      category: "creditCards"
    },
    {
      name: "American Express",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-amex.webp",
      category: "creditCards"
    },
    {
      name: "Tarjeta Alkosto",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-tarjeta-alkosto.webp",
      category: "creditCards"
    },
    {
      name: "Codensa",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-codensa.webp",
      category: "creditCards"
    },
    // Métodos digitales
    {
      name: "PSE",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-pse.webp",
      category: "digital"
    },
    {
      name: "Nequi",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-nequi.webp",
      category: "digital"
    },
    {
      name: "Daviplata",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-daviplata.webp",
      category: "digital"
    },
    {
      name: "Addi",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-addi-v2.webp",
      category: "digital"
    },
    // Bancos
    {
      name: "Bancolombia",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-bancolombia.webp",
      category: "banks"
    },
    {
      name: "Davivienda",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-davivienda.webp",
      category: "banks"
    },
    {
      name: "Banco de Bogotá",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-banco-bogota.webp",
      category: "banks"
    },
    // Puntos de pago
    {
      name: "Efecty",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-efecty.webp",
      category: "points"
    },
    {
      name: "Su Red",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/mp/mp-sured.webp",
      category: "points"
    }
  ];

  return (
    <section className="payment-methods">
      <div className="payment-methods__container">
        <div className="payment-methods__header">
          <h2 className="payment-methods__title">
            ¡Paga fácil y seguro, con tu medio de pago favorito!
          </h2>
          <a href="/medios-pago/c/medios-pago" className="payment-methods__view-all">
            Ver todo
          </a>
        </div>
        
        <div className="payment-methods__grid">
          {paymentMethods.map((method, index) => (
            <div key={index} className={`payment-method payment-method--${method.category}`}>
              <div className="payment-method__logo">
                <img 
                  src={method.logo} 
                  alt={method.name}
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
        
        {/* Sección especial de crédito 20 minutos */}
        <div className="credit-section">
          <div className="credit-section__content">
            <div className="credit-section__text">
              <h3>Crédito 20 minutos</h3>
              <p>¡Solicita tu crédito 20 minutos aquí!</p>
              <a href="https://www.credito20minutos.com/solicitar-credito/" className="credit-section__button">
                Solicita Ahora
              </a>
              <p className="credit-section__description">
                Registra tus datos y en breve obtendrás respuesta
              </p>
              <a href="#" className="credit-section__pay-link">
                Paga tus cuotas
              </a>
              <p className="credit-section__sub">
                Ingresa y paga desde la comodidad de tu dispositivo
              </p>
            </div>
            <div className="credit-section__logo">
              <img 
                src="https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/home/credit/logo-credito-20.webp" 
                alt="Crédito 20 minutos"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentMethods;