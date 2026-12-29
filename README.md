# LuminaSystem - Landing Page

Landing page corporativa para **LuminaSystem**, un emprendimiento de startup tecnológica especializada en desarrollo de software a medida, automatización de procesos y soluciones digitales para empresas en Venezuela y Latinoamérica. Construida con [Astro](https://astro.build), optimizada para rendimiento y desplegada en Vercel.

## 📋 Descripción

Sitio web de una sola página (landing page) que presenta los servicios, proyectos realizados, información sobre el equipo y un formulario de contacto para solicitud de servicios de desarrollo web, sistemas de información, aplicaciones móviles, automatizaciones e integraciones, consultorías y soporte técnico.

### Características principales
- **Astro** como framework de renderizado estático
- **Diseño responsivo** adaptado a móviles, tabletas y escritorio
- **Componentes modulares** en `.astro` con estilos scoped
- **Formulario de contacto** con envío de correo vía Resend
- **Iconos Feather** para los servicios
- **Tipografía** Poppins y Inter vía Fontsource
- **Despliegue en Vercel** mediante adapter oficial

## 🛠️ Instalación y ejecución

### Requisitos previos
- [Node.js](https://nodejs.org/) (v18 o superior)
- [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)
- Una cuenta en [Resend](https://resend.com) para el envío de emails (opcional, solo para el formulario de contacto)

### Pasos

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/LuminaSystemDev/landingpage_luminasystem.git
   cd landingpage_luminasystem
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Configura las variables de entorno**
   Crea un archivo `.env` en la raíz del proyecto con la siguiente variable:
   ```env
   API_SEND_MAIL_RESEND=tu_api_key_de_resend
   ```

4. **Ejecuta en modo desarrollo**
   ```bash
   npm run dev
   ```
   El sitio estará disponible en `http://localhost:4321`.

5. **Construye para producción**
   ```bash
   npm run build
   ```
   El resultado se genera en la carpeta `dist/`.

6. **Vista previa de la build localmente**
   ```bash
   npm run preview
   ```

### Comandos disponibles

| Comando | Acción |
|---------|--------|
| `npm install` | Instala todas las dependencias |
| `npm run dev` | Inicia el servidor de desarrollo en `localhost:4321` |
| `npm run build` | Genera la build de producción en `./dist/` |
| `npm run preview` | Vista previa local de la build de producción |
| `npm run astro` | Ejecuta comandos de la CLI de Astro |

## 🚀 Despliegue

El proyecto está configurado para desplegarse automáticamente en **Vercel** mediante el adapter `@astrojs/vercel`. Cada push a la rama `main` del repositorio GitHub activa un nuevo despliegue.

## 📁 Estructura del proyecto

```
/
├── public/
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── hero/
│   │   └── projects/
│   ├── components/
│   │   ├── about.astro
│   │   ├── contact_form.astro
│   │   ├── footer.astro
│   │   ├── header.astro
│   │   ├── hero.astro
│   │   ├── projects_grid.astro
│   │   └── Services.astro
│   ├── data/
│   │   ├── about.ts
│   │   ├── projects.ts
│   │   └── services.ts
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── README.md
```

## 📄 Licencia

Este proyecto es de propiedad de LuminaSystem. Todos los derechos reservados.