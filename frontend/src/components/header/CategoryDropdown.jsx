import React, { useState } from 'react';
import './CategoryDropdown.css';

const CategoryDropdown = ({ isOpen, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState('Celulares');

  const categories = {
    'Celulares': {
      brands: [
        { name: 'Apple', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
        { name: 'Samsung', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
        { name: 'Motorola', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Motorola-logo-black.svg' },
        { name: 'Honor', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/85/Honor_logo.svg' },
        { name: 'Xiaomi', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ae/Xiaomi_logo_%282021-%29.svg' },
        { name: 'Huawei', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/04/Huawei_Standard_logo.svg' },
        { name: 'Oppo', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Oppo_logo.svg' },
        { name: 'Vivo', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Vivo_logo.svg' },
        { name: 'Tecno', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Tecno_Mobile_logo.svg' },
        { name: 'realme', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/73/Realme_logo.svg' },
        { name: 'TCL', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/91/TCL_Logo.svg' },
        { name: 'Kalley', logo: '/assets/brands/kalley.png' },
        { name: 'ZTE', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/ZTE_Logo.svg' },
        { name: 'Infinix', logo: '/assets/brands/infinix.png' }
      ],
      subcategories: [
        'Productos relacionados',
        'Accesorios para celulares',
        'Seguro gratis para celulares',
        'Plan Refoma'
      ]
    },
    'Computadores': {
      brands: [
        { name: 'HP', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/HP_logo_2012.svg' },
        { name: 'Lenovo', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Lenovo_Global_Corporate_Logo.svg' },
        { name: 'Dell', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Dell_Logo.svg' },
        { name: 'Asus', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/ASUS_Logo.svg' },
        { name: 'Acer', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/00/Acer_2011.svg' },
        { name: 'Apple', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
        { name: 'MSI', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/MSI_Logo.svg' }
      ],
      subcategories: [
        'Portátiles',
        'Torres y Todo en Uno',
        'Tablets',
        'Accesorios',
        'Software'
      ]
    },
    'Televisores': {
      brands: [
        { name: 'Samsung', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
        { name: 'LG', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/20/LG_symbol.svg' },
        { name: 'Sony', logo: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/Sony_logo.svg' },
        { name: 'TCL', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/91/TCL_Logo.svg' },
        { name: 'Kalley', logo: '/assets/brands/kalley.png' }
      ],
      subcategories: [
        'Smart TV',
        'LED/QLED',
        'Soportes y bases',
        'Accesorios'
      ]
    },
    'Electrodomésticos': {
      brands: [
        { name: 'LG', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/20/LG_symbol.svg' },
        { name: 'Samsung', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg' },
        { name: 'Whirlpool', logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Whirlpool_logo.svg' },
        { name: 'Electrolux', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/Electrolux_logo.svg' }
      ],
      subcategories: [
        'Neveras',
        'Lavadoras',
        'Estufas',
        'Hornos microondas',
        'Aires acondicionados'
      ]
    }
  };

  const sidebarItems = Object.keys(categories);

  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="category-dropdown-overlay" onClick={handleOverlayClick}>
      <div className="category-dropdown">
        <div className="category-dropdown__header">
          <h3>Marca</h3>
          <button className="category-dropdown__close" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="category-dropdown__content">
          <div className="category-dropdown__sidebar">
            {sidebarItems.map((category) => (
              <button
                key={category}
                className={`category-dropdown__category ${
                  selectedCategory === category ? 'category-dropdown__category--active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ))}
          </div>

          <div className="category-dropdown__main">
            <div className="category-dropdown__brands">
              <div className="brands-grid">
                {categories[selectedCategory]?.brands.map((brand, index) => (
                  <a key={index} href={`/marca/${brand.name.toLowerCase()}`} className="brand-item">
                    <div className="brand-item__logo">
                      <img src={brand.logo} alt={brand.name} onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }} />
                      <div className="brand-item__fallback" style={{display: 'none'}}>
                        {brand.name}
                      </div>
                    </div>
                    <span className="brand-item__name">{brand.name}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="category-dropdown__subcategories">
              {categories[selectedCategory]?.subcategories.map((subcategory, index) => (
                <a key={index} href={`/categoria/${subcategory.toLowerCase().replace(/\s+/g, '-')}`} className="subcategory-link">
                  {subcategory}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryDropdown;