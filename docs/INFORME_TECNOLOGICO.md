# 🛠️ Informe Técnico de Tecnologías - Proyecto Alkosto React

Este documento detalla todas las tecnologías, librerías y herramientas utilizadas en el proyecto Alkosto React, explicando su propósito, versiones exactas y cómo se integran en la arquitectura del monorepo. Además, se describe el patrón de diseño MVC adoptado y su justificación.

---

## 📦 Arquitectura General

- **Monorepo:** Separación clara entre frontend (React) y backend (Python, futuro desarrollo).
- **Estructura:**
  - `frontend/` → Aplicación React
  - `backend/` → API y lógica de servidor (planeado)
  - `docs/` → Documentación técnica

---

## 🧩 Patrón de Diseño: MVC (Model-View-Controller)

El proyecto utiliza el patrón de diseño **MVC** para organizar el código de forma clara y escalable:

- **Model (Modelo):**
  - Ubicado en `frontend/src/models/` (ejemplo: `CategoryModel.js`).
  - Define la estructura y lógica de los datos que maneja la aplicación.

- **View (Vista):**
  - Ubicada en `frontend/src/views/` y `frontend/src/components/`.
  - Son los componentes React que renderizan la interfaz de usuario y muestran los datos al usuario.

- **Controller (Controlador):**
  - Ubicado en `frontend/src/controllers/` (ejemplo: `CategoryController.js`).
  - Gestiona la lógica de negocio, manipula los modelos y responde a las acciones del usuario.

**¿Por qué MVC?**
- Permite separar responsabilidades, facilitando el mantenimiento y la escalabilidad.
- Hace más sencillo el trabajo en equipo, ya que cada desarrollador puede enfocarse en una capa específica.
- Mejora la reutilización de código y la organización general del proyecto.

---

## 🚀 Tecnologías Principales

### 1. **React**
- **Versión:** ^19.1.1
- **Propósito:** Framework principal para construir interfaces de usuario reactivas y modulares.
- **Uso:** Todo el frontend está construido con componentes React, aprovechando hooks y el Context API.

### 2. **React DOM**
- **Versión:** ^19.1.1
- **Propósito:** Renderizado de componentes React en el DOM.

### 3. **React Scripts**
- **Versión:** 5.0.1
- **Propósito:** Herramientas para compilar, testear y servir la app.
- **Uso:** `npm start`, `npm run build`, `npm test`.

### 4. **Context API (React)**
- **Propósito:** Gestión de estado global (ejemplo: carrito de compras).
- **Uso:** Permite compartir datos entre componentes sin prop drilling.

### 5. **JavaScript (ES6+)**
- **Propósito:** Lenguaje base para el desarrollo de la aplicación.
- **Uso:** Sintaxis moderna, arrow functions, destructuración, módulos.

### 6. **CSS3**
- **Propósito:** Estilización de componentes y vistas.
- **Uso:** Estilos modulares por componente, responsive design, BEM.

### 7. **HTML5**
- **Propósito:** Estructura semántica de la aplicación.
- **Uso:** index.html en `public/`, etiquetas semánticas en componentes.

### 8. **Node.js & npm**
- **Node.js:** >=16.x (recomendado 18.x+)
- **npm:** >=7.x
- **Propósito:** Entorno de ejecución y gestión de dependencias.
- **Uso:** Scripts de desarrollo, instalación de paquetes, ejecución de servidor local.

### 9. **FontAwesome**
- **@fortawesome/react-fontawesome:** ^3.0.2
- **@fortawesome/free-solid-svg-icons:** ^7.0.0
- **Propósito:** Iconografía profesional y escalable.
- **Uso:** Iconos en header, navegación y botones.

### 10. **ESLint**
- **Propósito:** Linting y control de calidad de código JavaScript.
- **Uso:** Reglas de estilo, detección de errores y warnings.

### 11. **React Testing Library**
- **@testing-library/react:** ^16.3.0
- **@testing-library/jest-dom:** ^6.8.0
- **@testing-library/user-event:** ^13.5.0
- **@testing-library/dom:** ^10.4.1
- **Propósito:** Testing de componentes React.
- **Uso:** Pruebas unitarias y de integración para asegurar funcionalidad.

### 12. **Web Vitals**
- **Versión:** ^2.1.4
- **Propósito:** Métricas de rendimiento (FCP, LCP, CLS, TTFB).

### 13. **Git & GitHub**
- **Propósito:** Control de versiones y colaboración.
- **Uso:** Branching, commits, pull requests, CI/CD.

### 14. **Markdown**
- **Propósito:** Documentación técnica y guías.
- **Uso:** Archivos en `docs/` para documentación interna y externa.

---

## 🧩 Estructura de Componentes

- **Modularización:** Header dividido en TopBar, Logo, SearchBox, UserNavigation, MainHeader.
- **Vistas:** Footer, Hero, Productos, Categorías, etc.
- **Contextos:** CartContext para el carrito de compras.
- **Controladores y Modelos:** Separación de lógica y datos.

---

## 🛒 Librerías y Herramientas Adicionales

- **Jest:** Motor de pruebas para React Testing Library.
- **Prettier:** Formateo automático de código (opcional).
- **dotenv:** Manejo de variables de entorno (planeado para backend).
- **Docker:** Preparado para contenerización y despliegue (planeado).
- **Netlify/Vercel:** Plataformas de hosting para el frontend.

---

## 🏗️ Backend (Planeado)

- **Python 3.x**
- **Django / Django REST Framework**
- **PostgreSQL**
- **Redis**
- **Celery**
- **Docker**
- **AWS / Cloud**

---

## 📚 Documentación y Buenas Prácticas

- **Documentación centralizada:** Carpeta `docs/` con guías técnicas, arquitectura y flujo de trabajo.
- **Convenciones de commits:** `feat`, `fix`, `docs`, `refactor`, `test`, `chore`.
- **Branching model:** Git Flow para desarrollo colaborativo.
- **Testing:** Pruebas unitarias y de integración en frontend.
- **CI/CD:** Pipeline automatizado con GitHub Actions (planeado).

---

## 🔗 Referencias y Recursos

- [React](https://react.dev/)
- [React DOM](https://react.dev/reference/react-dom)
- [React Scripts](https://create-react-app.dev/docs/available-scripts/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [FontAwesome](https://fontawesome.com/)
- [ESLint](https://eslint.org/)
- [Jest](https://jestjs.io/)
- [Web Vitals](https://web.dev/vitals/)
- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)
- [Django](https://www.djangoproject.com/)
- [Docker](https://www.docker.com/)
- [GitHub Actions](https://github.com/features/actions)

---

**Última actualización:** 9 de septiembre de 2025
**Autor:** jmgalvis12 / Equipo Alkosto React
