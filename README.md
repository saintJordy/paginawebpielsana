# 🧴 Piel Sana - E-commerce Platform

Plataforma de comercio electrónico full-stack para productos de cuidado de la piel, desarrollada con Django REST Framework y Next.js.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.10+-blue.svg)
![Next.js](https://img.shields.io/badge/next.js-16.0-black.svg)
![Django](https://img.shields.io/badge/django-5.2-green.svg)

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Uso](#-uso)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [API Endpoints](#-api-endpoints)
- [Contribuir](#-contribuir)
- [Licencia](#-licencia)

## ✨ Características

### Funcionalidades Implementadas

- ✅ **Autenticación de Usuarios**
  - Registro de nuevos usuarios
  - Login con JWT tokens
  - Gestión de sesiones

- ✅ **Catálogo de Productos**
  - Visualización de productos
  - Detalles de producto individual
  - Información de stock y precios

- ✅ **Carrito de Compras**
  - Agregar/eliminar productos
  - Actualizar cantidades
  - Cálculo automático de totales

- ✅ **Proceso de Checkout**
  - Formulario de dirección de envío
  - Selección de método de pago (simulado)
  - Creación de órdenes
  - Confirmación de pedido

## 🛠 Tecnologías

### Backend
- **Django 5.2** - Framework web de Python
- **Django REST Framework** - API RESTful
- **Simple JWT** - Autenticación con tokens JWT
- **SQLite** - Base de datos (desarrollo)
- **CORS Headers** - Manejo de CORS

### Frontend
- **Next.js 16.0** - Framework de React
- **React 19.2** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS 4** - Framework de CSS
- **Context API** - Gestión de estado global

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Python 3.10+** - [Descargar Python](https://www.python.org/downloads/)
- **Node.js 18+** - [Descargar Node.js](https://nodejs.org/)
- **npm** o **yarn** - Gestor de paquetes de Node.js
- **Git** - Control de versiones

## 🚀 Instalación

### 1. Clonar el Repositorio

```bash
git clone https://github.com/saintJordy/paginawebpielsana.git
cd paginawebpielsana
```

### 2. Configurar el Backend

```bash
# Navegar a la carpeta del backend
cd backend

# Crear entorno virtual
python -m venv venv

# Activar entorno virtual
# En Windows:
.\venv\Scripts\activate
# En macOS/Linux:
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt

# Ejecutar migraciones
python manage.py migrate

# Crear superusuario (opcional)
python manage.py createsuperuser

# Cargar datos de ejemplo (opcional)
python manage.py seed_products
```

### 3. Configurar el Frontend

```bash
# Abrir una nueva terminal y navegar a la carpeta del frontend
cd frontend

# Instalar dependencias
npm install

# O con yarn
yarn install
```

## ⚙️ Configuración

### Variables de Entorno

#### Backend (`backend/config/settings.py`)
Las configuraciones principales ya están establecidas para desarrollo:
- `DEBUG = True`
- `ALLOWED_HOSTS = []`
- `CORS_ALLOWED_ORIGINS = ["http://localhost:3000"]`

#### Frontend (`frontend/src/lib/api.ts`)
La URL del API está configurada en:
```typescript
export const API_URL = 'http://localhost:8000/api';
```

## 🎯 Uso

### Iniciar el Backend

```bash
cd backend
.\venv\Scripts\activate  # Windows
python manage.py runserver
```

El servidor estará disponible en: `http://localhost:8000`

### Iniciar el Frontend

```bash
cd frontend
npm run dev
```

La aplicación estará disponible en: `http://localhost:3000`

### Acceder a la Aplicación

1. **Página Principal**: `http://localhost:3000`
2. **Catálogo de Productos**: `http://localhost:3000/products`
3. **Login**: `http://localhost:3000/login`
4. **Registro**: `http://localhost:3000/register`
5. **Carrito**: `http://localhost:3000/cart`
6. **Checkout**: `http://localhost:3000/checkout`

### Panel de Administración Django

Accede al panel de administración en: `http://localhost:8000/admin`

## 📁 Estructura del Proyecto

```
paginawebpielsana/
├── backend/
│   ├── config/              # Configuración del proyecto Django
│   │   ├── settings.py      # Configuraciones principales
│   │   └── urls.py          # URLs principales
│   ├── products/            # App de productos
│   │   ├── models.py        # Modelo de Product
│   │   ├── serializers.py   # Serializers de productos
│   │   ├── views.py         # Vistas/ViewSets
│   │   └── urls.py          # URLs de productos
│   ├── users/               # App de usuarios
│   │   ├── models.py        # Modelo de User personalizado
│   │   ├── serializers.py   # Serializers de autenticación
│   │   ├── views.py         # Vistas de registro/login
│   │   └── urls.py          # URLs de autenticación
│   ├── orders/              # App de órdenes y carrito
│   │   ├── models.py        # Modelos Cart, CartItem, Order
│   │   ├── serializers.py   # Serializers de órdenes
│   │   ├── views.py         # Vistas de carrito y órdenes
│   │   └── urls.py          # URLs de carrito/órdenes
│   ├── manage.py            # Script de gestión Django
│   └── requirements.txt     # Dependencias Python
│
├── frontend/
│   ├── src/
│   │   ├── app/             # Páginas de Next.js
│   │   │   ├── page.tsx     # Página principal
│   │   │   ├── login/       # Página de login
│   │   │   ├── register/    # Página de registro
│   │   │   ├── products/    # Catálogo y detalles
│   │   │   ├── cart/        # Carrito de compras
│   │   │   └── checkout/    # Proceso de checkout
│   │   ├── components/      # Componentes reutilizables
│   │   │   ├── Navbar.tsx   # Barra de navegación
│   │   │   └── AddToCartButton.tsx
│   │   └── lib/             # Utilidades y contextos
│   │       ├── api.ts       # Funciones de API
│   │       ├── auth.tsx     # Contexto de autenticación
│   │       └── cart.tsx     # Contexto del carrito
│   ├── package.json         # Dependencias Node.js
│   └── next.config.ts       # Configuración de Next.js
│
├── .gitignore               # Archivos ignorados por Git
└── README.md                # Este archivo
```

## 🔌 API Endpoints

### Autenticación
- `POST /api/users/register/` - Registro de usuario
- `POST /api/users/login/` - Login (obtener tokens JWT)
- `POST /api/users/token/refresh/` - Refrescar token
- `GET /api/users/me/` - Obtener usuario actual

### Productos
- `GET /api/products/` - Listar todos los productos
- `GET /api/products/{id}/` - Obtener detalle de producto

### Carrito
- `GET /api/cart/` - Obtener carrito del usuario
- `POST /api/cart/items/` - Agregar item al carrito
- `PATCH /api/cart/items/{id}/` - Actualizar cantidad
- `DELETE /api/cart/items/{id}/` - Eliminar item del carrito

### Órdenes
- `POST /api/orders/` - Crear nueva orden

## 🧪 Testing

### Backend
```bash
cd backend
python manage.py test
```

### Frontend
```bash
cd frontend
npm test
```

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Roadmap

### Próximas Funcionalidades
- [ ] Integración con pasarela de pago real (Stripe/PayPal)
- [ ] Sistema de reviews y calificaciones
- [ ] Wishlist de productos
- [ ] Historial de órdenes del usuario
- [ ] Panel de administración personalizado
- [ ] Búsqueda y filtros avanzados
- [ ] Notificaciones por email
- [ ] Soporte multi-idioma
- [ ] Modo oscuro
- [ ] PWA (Progressive Web App)

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👤 Autor

**Jorge (saintJordy)**
- GitHub: [@saintJordy](https://github.com/saintJordy)
- Email: jorgeuke@gmail.com

## 🙏 Agradecimientos

- Django Documentation
- Next.js Documentation
- Tailwind CSS
- La comunidad de desarrolladores

---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub!
