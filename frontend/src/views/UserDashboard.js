import React, { useState } from 'react';
import './UserDashboard.css';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('account');
  const [user, setUser] = useState({
    name: 'Juan Pérez',
    email: 'juan.perez@email.com',
    phone: '+57 300 123 4567',
    document: '12345678',
    address: 'Calle 123 #45-67, Bogotá, Colombia'
  });

  const [orders, setOrders] = useState([
    {
      id: 'ALK001234',
      date: '2024-10-01',
      total: 1250000,
      status: 'Entregado',
      items: 2,
      products: ['iPhone 15 Pro', 'AirPods Pro']
    },
    {
      id: 'ALK001235',
      date: '2024-09-28',
      total: 850000,
      status: 'En camino',
      items: 1,
      products: ['Laptop HP Pavilion']
    },
    {
      id: 'ALK001236',
      date: '2024-09-15',
      total: 450000,
      status: 'Entregado',
      items: 3,
      products: ['Smart TV 43"', 'Chromecast', 'Cable HDMI']
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Entregado': return '#4caf50';
      case 'En camino': return '#ff9800';
      case 'Procesando': return '#2196f3';
      case 'Cancelado': return '#f44336';
      default: return '#666';
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'account':
        return (
          <div className="dashboard-content">
            <div className="dashboard-header">
              <h2>Mi Cuenta</h2>
              <p>Gestiona tu información personal y preferencias</p>
            </div>
            
            <div className="account-sections">
              <div className="account-section">
                <h3>Información Personal</h3>
                <div className="account-info">
                  <div className="info-item">
                    <label>Nombre completo</label>
                    <span>{user.name}</span>
                  </div>
                  <div className="info-item">
                    <label>Correo electrónico</label>
                    <span>{user.email}</span>
                  </div>
                  <div className="info-item">
                    <label>Teléfono</label>
                    <span>{user.phone}</span>
                  </div>
                  <div className="info-item">
                    <label>Documento</label>
                    <span>{user.document}</span>
                  </div>
                  <div className="info-item">
                    <label>Dirección</label>
                    <span>{user.address}</span>
                  </div>
                </div>
                <button className="btn-edit">Editar información</button>
              </div>

              <div className="account-section">
                <h3>Seguridad</h3>
                <div className="security-options">
                  <button className="security-btn">
                    <span>Cambiar contraseña</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </button>
                  <button className="security-btn">
                    <span>Configurar autenticación de dos factores</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'orders':
        return (
          <div className="dashboard-content">
            <div className="dashboard-header">
              <h2>Mis Pedidos</h2>
              <p>Revisa el estado de tus compras y historial</p>
            </div>
            
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div className="order-info">
                      <h4>Pedido #{order.id}</h4>
                      <p>Fecha: {new Date(order.date).toLocaleDateString('es-CO')}</p>
                    </div>
                    <div className="order-status">
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(order.status) }}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="order-details">
                    <div className="order-products">
                      <strong>Productos ({order.items}):</strong>
                      <ul>
                        {order.products.map((product, index) => (
                          <li key={index}>{product}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="order-total">
                      <strong>Total: {formatPrice(order.total)}</strong>
                    </div>
                  </div>
                  
                  <div className="order-actions">
                    <button className="btn-secondary">Ver detalles</button>
                    <button className="btn-secondary">Descargar factura</button>
                    {order.status === 'En camino' && (
                      <button className="btn-primary">Rastrear pedido</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'favorites':
        return (
          <div className="dashboard-content">
            <div className="dashboard-header">
              <h2>Mis Favoritos</h2>
              <p>Productos que has marcado como favoritos</p>
            </div>
            
            <div className="favorites-grid">
              <div className="favorite-item">
                <img src="https://via.placeholder.com/200x200" alt="Producto favorito" />
                <h4>iPhone 15 Pro Max</h4>
                <p className="price">{formatPrice(5299000)}</p>
                <button className="btn-primary">Agregar al carrito</button>
              </div>
              <div className="favorite-item">
                <img src="https://via.placeholder.com/200x200" alt="Producto favorito" />
                <h4>MacBook Pro 14"</h4>
                <p className="price">{formatPrice(8999000)}</p>
                <button className="btn-primary">Agregar al carrito</button>
              </div>
            </div>
          </div>
        );

      case 'addresses':
        return (
          <div className="dashboard-content">
            <div className="dashboard-header">
              <h2>Mis Direcciones</h2>
              <p>Gestiona tus direcciones de envío</p>
            </div>
            
            <div className="addresses-list">
              <div className="address-card">
                <div className="address-info">
                  <h4>Casa</h4>
                  <p>Calle 123 #45-67<br />Bogotá, Colombia<br />Código postal: 110111</p>
                </div>
                <div className="address-actions">
                  <button className="btn-secondary">Editar</button>
                  <button className="btn-danger">Eliminar</button>
                </div>
              </div>
              
              <button className="add-address-btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5v14m-7-7h14" stroke="currentColor" strokeWidth="2"/>
                </svg>
                Agregar nueva dirección
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="user-dashboard">
      <div className="dashboard-container">
        <div className="dashboard-sidebar">
          <div className="user-profile">
            <div className="user-avatar">
              <span>{user.name.charAt(0)}</span>
            </div>
            <div className="user-info">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
          </div>
          
          <nav className="dashboard-nav">
            <button 
              className={`nav-item ${activeTab === 'account' ? 'active' : ''}`}
              onClick={() => setActiveTab('account')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/>
                <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Mi cuenta
            </button>
            
            <button 
              className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" stroke="currentColor" strokeWidth="2"/>
                <rect x="8" y="2" width="8" height="4" rx="1" ry="1" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Mis pedidos
            </button>
            
            <button 
              className={`nav-item ${activeTab === 'favorites' ? 'active' : ''}`}
              onClick={() => setActiveTab('favorites')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Favoritos
            </button>
            
            <button 
              className={`nav-item ${activeTab === 'addresses' ? 'active' : ''}`}
              onClick={() => setActiveTab('addresses')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2"/>
                <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Direcciones
            </button>
            
            <button className="nav-item logout">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="2"/>
                <polyline points="16,17 21,12 16,7" stroke="currentColor" strokeWidth="2"/>
                <line x1="21" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Cerrar sesión
            </button>
          </nav>
        </div>
        
        <main className="dashboard-main">
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;