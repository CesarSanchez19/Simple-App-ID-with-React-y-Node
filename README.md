# Simple App ID with React y Node

Este proyecto es una aplicación web que implementa autenticación segura utilizando **IBM Cloud App ID**, con un frontend en **React** y un backend en **Node.js (Express)**.

## 🚀 Arquitectura del Proyecto

El proyecto está dividido en dos partes principales, gestionadas en un monorepo utilizando `pnpm` como gestor de paquetes:

- **`/frontend`**: Interfaz de usuario construida con React y Vite. Incluye un rediseño moderno con tema claro, tipografía limpia (Inter) y micro-interacciones pulidas.
- **`/backend`**: Servidor API construido con Node.js y Express. Gestiona la autenticación, la comunicación con IBM App ID y protege las rutas utilizando `passport` y `express-session`.

## 🛠️ Tecnologías Principales

### Frontend
- **React 19**
- **Vite** (Bundler)
- **React Router DOM** (Enrutamiento y protección de rutas)
- **Axios** (Peticiones HTTP)
- **CSS Modules** (Estilos y variables de diseño)

### Backend
- **Node.js**
- **Express.js**
- **IBM Cloud App ID SDK** (`ibmcloud-appid`)
- **Passport.js** (`passport`, `passport-http-bearer`)
- **Express Session**

## 📦 Instalación y Configuración

1. **Clonar el repositorio** y navegar a la carpeta raíz del proyecto.
2. **Instalar dependencias globales**:
   Asegúrate de tener `pnpm` instalado. Desde la raíz del proyecto, ejecuta:
   ```bash
   pnpm install
   ```

3. **Configuración del Backend**:
   Navega al directorio `/backend` y crea un archivo `.env` basado en las credenciales de tu instancia de IBM Cloud App ID.
   ```bash
   cd backend
   # Crear archivo .env y configurar variables (ej. CLIENT_ID, TENANT_ID, SECRET, etc.)
   ```

## ⚙️ Ejecución en Entorno de Desarrollo

Puedes iniciar tanto el frontend como el backend de forma independiente o utilizando las herramientas de tu entorno.

**Para el Frontend:**
```bash
cd frontend
pnpm run dev
```

**Para el Backend:**
```bash
cd backend
pnpm run dev
```

## 🎨 Características de la Interfaz (Frontend)

El frontend ha sido recientemente rediseñado siguiendo principios avanzados de "Design Engineering":
- **Layout dividido (Login)**: Un diseño atractivo que combina gradientes decorativos con tarjetas blancas minimalistas.
- **Dashboard Estadístico**: Paneles de información rápida sobre el usuario autenticado (Proveedor, Región, Fecha de creación).
- **Micro-interacciones**:
  - Efectos *Scale-on-press* en botones para respuesta táctil.
  - Animaciones CSS *stagger* de entrada (`fadeInUp`) para presentar la información secuencialmente de forma suave.
  - *Hover elevations* (sombras en lugar de bordes duros) para dar profundidad a las tarjetas de información.

## 🔐 Flujo de Autenticación

1. El usuario accede al **Frontend** (`/login`).
2. Al hacer clic en "Iniciar sesión", la aplicación redirige al **Backend**, que inicializa el flujo de OAuth 2.0 con IBM App ID.
3. El usuario se autentica en la página segura de IBM.
4. IBM App ID redirige de vuelta al Backend con los tokens de sesión.
5. El Backend establece una sesión de usuario y redirige al Frontend (`/dashboard`).
6. El Frontend solicita los datos del usuario (`authService.getMe()`) y muestra la información en pantalla.
