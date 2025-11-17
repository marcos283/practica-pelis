# 🎬 Galería de Películas

Una galería de películas moderna e impactante construida con React y la API de The Movie Database (TMDB).

## ✨ Características

- 🎨 **Efectos visuales impactantes**:
  - Cards 3D con efecto tilt (hover interactivo)
  - Hero parallax con animaciones escalonadas
  - Transiciones suaves tipo Netflix
  - Glass morphism y efectos de brillo

- 🎥 **Funcionalidades**:
  - Hero section con película destacada del día
  - Galería de películas populares
  - Tendencias del momento
  - Búsqueda de películas
  - Diseño responsive

## 🚀 Instalación

1. **Clona el repositorio** (si aplica) o usa este proyecto

2. **Instala las dependencias**:
   ```bash
   npm install
   ```

3. **Configura tu API Key de TMDB**:
   - Ve a [TMDB](https://www.themoviedb.org/settings/api) y crea una cuenta
   - Solicita una API Key (es gratis)
   - Copia el archivo `.env.example` a `.env`:
     ```bash
     cp .env.example .env
     ```
   - Edita el archivo `.env` y reemplaza `your_api_key_here` con tu API Key:
     ```
     VITE_TMDB_API_KEY=tu_api_key_aqui
     ```

4. **Inicia el servidor de desarrollo**:
   ```bash
   npm run dev
   ```

5. **Abre tu navegador** en `http://localhost:5173`

## 🛠️ Tecnologías Utilizadas

- **React 18** - Framework principal
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Estilos y animaciones
- **Axios** - Peticiones HTTP
- **Vanilla Tilt** - Efecto 3D en las cards
- **TMDB API** - Base de datos de películas

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Hero.jsx         # Hero section con parallax
│   ├── MovieCard.jsx    # Card de película con efecto 3D
│   ├── MovieGrid.jsx    # Grid de películas
│   ├── SearchBar.jsx    # Barra de búsqueda
│   └── Loading.jsx      # Componente de carga
├── services/
│   └── tmdb.js          # Servicio de API de TMDB
├── App.jsx              # Componente principal
└── index.css            # Estilos globales
```

## 🎯 Efectos Implementados

1. **Efecto 3D Tilt**: Las cards se inclinan siguiendo el movimiento del mouse
2. **Parallax Hero**: El fondo se mueve a diferente velocidad que el contenido
3. **Animaciones escalonadas**: Los elementos aparecen uno tras otro
4. **Glass Morphism**: Efecto de cristal esmerilado en botones y badges
5. **Hover elegante**: Información adicional aparece al pasar el mouse
6. **Loading animado**: Spinners con animaciones suaves

## 📝 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Vista previa de la build de producción

## 🔑 Obtener API Key de TMDB

1. Regístrate en [The Movie Database](https://www.themoviedb.org/signup)
2. Ve a [Settings > API](https://www.themoviedb.org/settings/api)
3. Solicita una API Key (Developer)
4. Acepta los términos
5. Copia tu API Key (v3 auth)

## 📸 Preview

La aplicación incluye:
- Hero con película destacada y efecto parallax
- Grid de películas con efecto 3D
- Búsqueda funcional
- Diseño responsive
- Animaciones fluidas

## 🤝 Contribuciones

Este es un proyecto de práctica. Siéntete libre de hacer fork y experimentar.

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**Powered by TMDB** 🎬
