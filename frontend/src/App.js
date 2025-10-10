import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import CategoryNavbar from './views/CategoryNavbar';
import Hero from './views/Hero';
import BenefitsBar from './views/BenefitsBar';
import PromotionalSections from './views/PromotionalSections';
import FeaturedBrands from './views/FeaturedBrands';
import PaymentMethods from './views/PaymentMethods';
import InstallationServices from './views/InstallationServices';
import Productos from './views/Productos';
import Footer from './views/Footer';
import UserDashboard from './views/UserDashboard';
import ShoppingCart from './views/ShoppingCart';
import { CartProvider } from './context/CartContext';

// Componente para la página principal
const HomePage = () => (
  <>
    <CategoryNavbar />
    <Hero />
    <BenefitsBar />
    <PromotionalSections />
    <FeaturedBrands />
    <PaymentMethods />
    <InstallationServices />
    <Productos />
  </>
);

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Header />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/dashboard" element={<UserDashboard />} />
              <Route path="/cart" element={<ShoppingCart />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;