import React from 'react';
import './FeaturedBrands.css';

const FeaturedBrands = () => {
  const brands = [
    {
      name: "Apple",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/apple-logo.webp",
      link: "/c/apple",
      alt: "Apple"
    },
    {
      name: "Samsung",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/samsung-logo.webp",
      link: "/c/samsung",
      alt: "Samsung"
    },
    {
      name: "HP",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/hp-logo.webp",
      link: "/c/hp",
      alt: "HP"
    },
    {
      name: "LG",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/lg-logo.webp",
      link: "/c/lg",
      alt: "LG"
    },
    {
      name: "Lenovo",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/lenovo-logo.webp",
      link: "/c/lenovo",
      alt: "Lenovo"
    },
    {
      name: "ASUS",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/asus-logo.webp",
      link: "/c/asus",
      alt: "ASUS"
    },
    {
      name: "Kalley",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/kalley-logo.webp",
      link: "/c/kalley",
      alt: "Kalley"
    },
    {
      name: "Xiaomi",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/xiaomi-logo.webp",
      link: "/c/xiaomi",
      alt: "Xiaomi"
    },
    {
      name: "Motorola",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/motorola-logo.webp",
      link: "/c/motorola",
      alt: "Motorola"
    },
    {
      name: "Haceb",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/haceb-logo.webp",
      link: "/c/haceb",
      alt: "Haceb"
    },
    {
      name: "Whirlpool",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/whirlpool-logo.webp",
      link: "/c/whirlpool",
      alt: "Whirlpool"
    },
    {
      name: "Mabe",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/mabe-logo.webp",
      link: "/c/mabe",
      alt: "Mabe"
    },
    {
      name: "Bose",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/bose-logo.webp",
      link: "/c/bose",
      alt: "Bose"
    },
    {
      name: "Epson",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/epson-logo.webp",
      link: "/c/epson",
      alt: "Epson"
    },
    {
      name: "OPPO",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/oppo-logo.webp",
      link: "/c/oppo",
      alt: "OPPO"
    },
    {
      name: "Challenger",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/challenger-logo.webp",
      link: "/c/challenger",
      alt: "Challenger"
    },
    {
      name: "Acer",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/acer-logo.webp",
      link: "/c/acer",
      alt: "Acer"
    },
    {
      name: "TCL",
      logo: "https://media.aws.alkomprar.com/ymarketingcolcomercio/Alkosto/2024/agosto-alkosto/brands/tcl-logo.webp",
      link: "/c/tcl",
      alt: "TCL"
    }
  ];

  return (
    <section className="featured-brands">
      <div className="featured-brands__container">
        <div className="featured-brands__header">
          <h2 className="featured-brands__title">Lleva a casa las mejores marcas</h2>
          <a href="/marcas/c/marcas" className="featured-brands__view-all">
            Ver todo
          </a>
        </div>
        
        <div className="featured-brands__grid">
          {brands.map((brand, index) => (
            <div key={index} className="featured-brand">
              <a href={brand.link} className="featured-brand__link">
                <div className="featured-brand__logo">
                  <img 
                    src={brand.logo} 
                    alt={brand.alt}
                    loading="lazy"
                  />
                </div>
                <span className="featured-brand__name">{brand.name}</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedBrands;