# DICOR Carbones y Repuestos — Sitio Web Oficial

Sitio web institucional desarrollado para **DICOR Carbones y Repuestos**, empresa ubicada en Córdoba Capital, Argentina, especializada en la venta de carbones y repuestos para herramientas eléctricas y electrodomésticos.

---

## 🌐 Sitio en Producción

[dicorcarbones.com.ar](https://dicorcarbones.com.ar)

---

## 📋 Descripción

El sitio fue desarrollado con el objetivo de brindar una presencia digital moderna y funcional para el negocio, permitiendo a los clientes explorar el catálogo de productos, conocer la empresa y realizar consultas de forma directa.

### Páginas

- **Inicio** — presentación del negocio, propuesta de valor y carrusel de marcas distribuidoras
- **Nuestra Empresa** — historia, misión y valores de DICOR
- **Productos** — catálogo completo con búsqueda y filtrado por categoría
- **Contacto** — formulario de contacto con mapa de ubicación

---

## 🛠️ Stack Tecnológico

### Frontend
- **React** — biblioteca principal de UI
- **React Router DOM** — navegación entre páginas
- **Tailwind CSS** — estilos y diseño responsive
- **Vite** — bundler y servidor de desarrollo
- **Lucide React** — iconografía
- **React Toastify** — notificaciones y feedback al usuario
- **React Helmet Async** — SEO y meta tags dinámicos por página

### Backend
- **Función serverless de Vercel** (`api/contacto.js`) — recibe el formulario de contacto
- **Resend** — envío de las consultas por email (no se guardan en base de datos)

### Infraestructura
- **Vercel** — hosting del sitio y de la función
- **Cloudinary** — almacenamiento y entrega de imágenes
- **GitHub** — control de versiones

### Variables de entorno (Vercel)

| Variable | Uso |
|---|---|
| `RESEND_API_KEY` | Clave de la API de Resend |
| `EMAIL_TO` | Casilla que recibe las consultas |
| `EMAIL_FROM` | Opcional. Remitente, requiere un dominio verificado en Resend |

Para probar el formulario en local usar `vercel dev` (`npm run dev` no ejecuta las funciones de `api/`).

---

## ✨ Funcionalidades Destacadas

- Catálogo de productos con búsqueda en tiempo real por nombre, código o categoría
- Buscador desde el inicio y enlaces directos por categoría (`/productos?q=…`, `/productos?cat=…`)
- Formulario de contacto con validación, protección honeypot y notificación por email
- Carrusel de marcas en CSS y apariciones suaves al hacer scroll (respetan "reducir movimiento")
- Paleta y tipografía (Manrope) definidas en `tailwind.config.js`; catálogo en `src/data/catalog.js`
- Diseño completamente responsive (mobile, tablet, desktop)
- Datos estructurados (JSON-LD) y meta descripción en español
- Navegación con indicador de página activa

---

## 🏢 Sobre DICOR

DICOR Carbones y Repuestos es una empresa con sede en Córdoba Capital, Argentina, dedicada a la distribución de repuestos para herramientas eléctricas de las principales marcas del mercado: Bosch, DeWalt, Makita, Milwaukee, Black & Decker, Gamma, Hitachi, Skil, entre otras. Ofrece envíos a todo el país y asesoramiento técnico especializado.
