# AirDemo

[English](README.md) · [العربية](README.ar.md)

Una aplicación mínima de "Hola mundo" creada con [React](https://react.dev/) 19 y [Vite](https://vite.dev/).

## Primeros pasos

```bash
npm install
npm run dev
```

El servidor de desarrollo imprime una URL local (por defecto [http://localhost:5173](http://localhost:5173)) y admite Hot Module Replacement: edita `src/App.jsx` y la página se actualiza sin recargar.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite con HMR |
| `npm run build` | Genera una compilación de producción en `dist/` |
| `npm run preview` | Sirve localmente la salida compilada de `dist/` |
| `npm run lint` | Analiza el proyecto con [Oxlint](https://oxc.rs) |

## Estructura del proyecto

```
index.html        HTML de entrada; carga src/main.jsx
src/main.jsx      Monta <App /> en #root con React StrictMode
src/App.jsx       El componente Hola mundo
src/index.css     Tokens de diseño (claro/oscuro) y estilos base de los elementos
src/App.css       Diseño y estilos propios de <App />
public/           Recursos estáticos servidos tal cual en la raíz del sitio
```

Los estilos usan CSS plano con propiedades personalizadas definidas en `src/index.css`. Los temas claro y oscuro se gestionan automáticamente mediante `prefers-color-scheme`, así que conviene usar los tokens existentes (`--text`, `--text-h`, `--bg`, `--border`, `--code-bg`) en lugar de colores fijos.
