import React, { useState } from 'react';
import './LoginModal.css';

const LoginModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la lógica de autenticación
    console.log('Login attempt:', { email, password });
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="login-modal-overlay" onClick={handleOverlayClick}>
      <div className="login-modal">
        <div className="login-modal__header">
          <h2 className="login-modal__title">
            {isLogin ? 'Ingresar o crear cuenta' : 'Crear cuenta'}
          </h2>
          <button className="login-modal__close" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="login-modal__content">
          {isLogin && (
            <p className="login-modal__subtitle">
              Accede a tus datos personales, tus pedidos y solicita devoluciones.
            </p>
          )}

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-form__field">
              <input
                type="email"
                placeholder="Correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="login-form__input"
                required
              />
            </div>

            {!isLogin && (
              <div className="login-form__field">
                <input
                  type="text"
                  placeholder="Nombre completo"
                  className="login-form__input"
                  required
                />
              </div>
            )}

            <div className="login-form__field">
              <input
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login-form__input"
                required
              />
            </div>

            <button type="submit" className="login-form__submit">
              {isLogin ? 'Continuar' : 'Crear cuenta'}
            </button>
          </form>

          <div className="login-modal__divider">
            <span>o</span>
          </div>

          <div className="login-modal__social">
            <button className="social-button social-button--google">
              <img src="https://developers.google.com/identity/images/g-logo.png" alt="Google" />
              Continúa con Google
            </button>
            <button className="social-button social-button--facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Continúa con Facebook
            </button>
          </div>

          <div className="login-modal__options">
            <a href="#" className="login-modal__link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 17h6l3 3v-3h2V7H8v10z" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Sigue tu pedido
            </a>
            <p className="login-modal__option-text">
              Revisa el estado actual de tu pedido.
            </p>

            <a href="#" className="login-modal__link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2"/>
                <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Descarga tu factura
            </a>
            <p className="login-modal__option-text">
              Consulta y descarga tu factura electrónica.
            </p>
          </div>

          <div className="login-modal__footer">
            {isLogin ? (
              <p>
                ¿No tienes cuenta?{' '}
                <button
                  type="button"
                  className="login-modal__switch"
                  onClick={() => setIsLogin(false)}
                >
                  Regístrate
                </button>
              </p>
            ) : (
              <p>
                ¿Ya tienes cuenta?{' '}
                <button
                  type="button"
                  className="login-modal__switch"
                  onClick={() => setIsLogin(true)}
                >
                  Inicia sesión
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;