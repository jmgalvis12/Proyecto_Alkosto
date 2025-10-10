import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import LoginModal from './LoginModal';
import CategoryDropdown from './CategoryDropdown';
import './UserNavigation.css';

const UserIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const CartIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"></circle>
    <circle cx="20" cy="21" r="1"></circle>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
  </svg>
);

const UserNavigation = () => {
  const { cartItemCount } = useCart();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleAccountClick = () => {
    setIsLoginModalOpen(true);
  };

  const handleCategoryClick = () => {
    setIsCategoryDropdownOpen(true);
  };

  const handleCartClick = () => {
    navigate('/cart');
  };

  return (
    <>
      <nav className="header-user-nav">
        <ul className="header-user-nav__list">
          <li className="header-user-nav__item header-user-nav__item--categories">
            <button 
              className="header-user-nav__categories"
              onClick={handleCategoryClick}
            >
              <svg className="header-user-nav__icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <span className="header-user-nav__text">Categorías</span>
            </button>
          </li>
          <li className="header-user-nav__item header-user-nav__item--account">
            <button 
              className="header-user-nav__account"
              onClick={handleAccountClick}
            >
              <UserIcon className="header-user-nav__icon" />
              <span className="header-user-nav__text">Mi cuenta</span>
            </button>
          </li>
          <li className="header-user-nav__item header-user-nav__item--cart">
            {cartItemCount > 0 && (
              <span className="header-user-nav__counter">{cartItemCount}</span>
            )}
            <button className="header-user-nav__cart" onClick={handleCartClick}>
              <CartIcon className="header-user-nav__icon" />
              <span className="header-user-nav__text">Mi carrito</span>
            </button>
          </li>
        </ul>
      </nav>
      
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
      
      <CategoryDropdown 
        isOpen={isCategoryDropdownOpen} 
        onClose={() => setIsCategoryDropdownOpen(false)} 
      />
    </>
  );
};

export default UserNavigation;
