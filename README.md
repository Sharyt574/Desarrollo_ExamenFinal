# 🛒 SharStore - Sistema de Gestión
Sistema de gestión de tienda electrónica con Vue.js 3 que permite administrar productos y usuarios mediante operaciones CRUD, autenticación y protección de rutas.

## 👥 Autores
- Shary Torcoroma Jimenez Arenas - 192467
- Dariani Leandra Garcia Cuella  - 192522

## 🚀 Tecnologías
- Vue.js 3
- Vue Router 4
- Bootstrap 5
- Axios
- MockAPI

## ✨ Características
- ✅ Sistema de autenticación con login
- ✅ CRUD completo de productos (crear, leer, actualizar, eliminar)
- ✅ CRUD completo de usuarios
- ✅ Gestión de imágenes de productos
- ✅ Protección de rutas
- ✅ Alertas flotantes
- ✅ Modales de confirmación

## 📦 Instalación
```bash
# Clonar el repositorio
git clone https://github.com/Sharyt574/Desarrollo_ExamenFinal.git

# Entrar al directorio
cd sharstore-vue

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run serve
```

## 🌐 URL de la Aplicación
```
http://localhost:8080
```

## 🔑 Credenciales de Prueba
```
Usuario: juan
Contraseña: juan123
```

## 📁 Estructura del Proyecto
```
src/
├── components/          # Componentes reutilizables
│   ├── NavBar.vue
│   └── AlertMessage.vue
├── views/              # Vistas principales
│   ├── LoginView.vue
│   ├── UsersView.vue
│   └── ProductsView.vue
├── router/             # Configuración de rutas
│   └── index.js
├── services/           # Servicios de API
│   └── api.js
├── App.vue
└── main.js
```

## 🛠 Funcionalidades

### Autenticación
- Login con validación de credenciales
- Token de sesión en localStorage
- Protección de rutas administrativas

### Gestión de Productos
- CRUD completo de productos
- Gestión de imágenes con URL
- Formato de precios colombianos
- Indicadores de stock con colores

### Gestión de Usuarios
- CRUD completo de usuarios
- Validación de formularios
- Gestión de credenciales

## 🌍 API Backend
**Base URL:** 'https://6939f645c8d59937aa0973ad.mockapi.io/'

**Endpoints:**
```
GET/POST/PUT/DELETE    /users       # Gestión de usuarios
GET/POST/PUT/DELETE    /products    # Gestión de productos
```

## 🎨 Paleta de Colores
- **Navbar:** #007BFF (Azul)
- **Productos:** #28A745 (Verde)
- **Peligro:** #DC3545 (Rojo)
- **Login:** Gradiente morado-azul

## 📸 Capturas de Pantalla

### Login
Pantalla de inicio con fondo tecnológico.

### Gestión de Productos
Tabla con imágenes, precios y badges de stock.

### Gestión de Usuarios
Vista de usuarios con modales CRUD.

## 📝 Licencia
Proyecto académico - Desarrollo de Aplicaciones Web y Sistemas Operativos

## 📧 Contacto
- Shary Torcoroma Jimenez Arenas - 192467
- Dariani Leandra Garcia Cuella  - 192522

**Repositorio:** https://github.com/Sharyt574/Desarrollo_ExamenFinal.git

**Fecha:**  12 Diciembre 2024
