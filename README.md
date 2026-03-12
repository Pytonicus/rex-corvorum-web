# Rex Corvorum — Web Personal

Web personal de una sola página (SPA) con estética retro-vectorial inspirada en los gráficos de las recreativas de los años 80 (Asteroids).

## 🛠 Stack

- **React** + **Vite**
- **Tailwind CSS v4**
- **JetBrains Mono** (Google Fonts)
- **gh-pages** para despliegue en GitHub Pages

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/fullcoder-learning/rex-corvorum-web.git
cd rex-corvorum-web

# Instalar dependencias
npm install
```

## 🚀 Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## 📤 Despliegue en GitHub Pages

```bash
# Build + deploy automático
npm run deploy
```

Este comando ejecuta `vite build` y publica la carpeta `dist/` en la rama `gh-pages`.

## 📁 Estructura

```
src/
├── components/
│   ├── Navbar.jsx         # Navegación fija con anclas
│   ├── Hero.jsx           # Presentación + ASCII crow
│   ├── About.jsx          # Sobre mí
│   ├── Timeline.jsx       # Línea de tiempo / Trayectoria
│   ├── Projects.jsx       # Proyectos con tarjetas wireframe
│   ├── Certifications.jsx # Formación y certificaciones
│   ├── TechStack.jsx      # Stack tecnológico
│   └── Contact.jsx        # Contacto + footer
├── App.jsx                # Componente raíz
├── main.jsx               # Entry point
└── index.css              # Estilos globales retro
```

## 🎨 Estética

- Fondo negro puro `#000000`
- Texto blanco `#FFFFFF`
- Acentos verde fósforo `#39FF14`
- Acentos cian eléctrico `#00FFFF`
- Tipografía monospace (JetBrains Mono)
- Efecto scanlines CRT
- Cursor terminal parpadeante
- Tarjetas wireframe sin relleno

## 📄 Licencia

MIT
