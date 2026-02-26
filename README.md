# Interactive Digital Brochure

Brochure digital interactivo (React + Vite) con soporte para **español** e **inglés**. Proyecto original en [Figma](https://www.figma.com/design/DhL1hsJPCOshw5vfZetUks/Interactive-Digital-Brochure).

---

## Guía rápida después de clonar el repositorio

Sigue estos pasos para tener el proyecto funcionando en tu máquina.

### 1. Requisitos previos

- **Node.js** 18 o superior (recomendado 20+).  
  Comprueba la versión:
  ```bash
  node -v
  ```
- **npm** (viene con Node) o **yarn** / **pnpm** si los usas.

### 2. Clonar el repositorio

Si aún no lo has clonado:

```bash
git clone <url-del-repositorio>
cd "Interactive Digital Brochure"
```

### 3. Instalar dependencias

Desde la raíz del proyecto:

```bash
npm install
```

Esto crea la carpeta `node_modules` e instala todas las dependencias definidas en `package.json`. Solo hace falta hacerlo una vez (o cuando cambien las dependencias del proyecto).

### 4. Ejecutar en modo desarrollo

```bash
npm run dev
```

Se inicia el servidor de desarrollo. En la terminal verás una URL (por ejemplo `http://localhost:5173`). Abre esa URL en el navegador para ver el brochure.

- Los cambios en el código se reflejan automáticamente (hot reload).
- Para detener el servidor: `Ctrl + C` en la terminal.

### 5. Generar build de producción (opcional)

Para generar la versión optimizada para subir a un servidor o hosting:

```bash
npm run build
```

Los archivos quedan en la carpeta `build/`. Puedes desplegar el contenido de `build/` en cualquier hosting estático (Vercel, Netlify, GitHub Pages, etc.).

---

## Resumen de comandos

| Comando           | Descripción                          |
|-------------------|--------------------------------------|
| `npm install`     | Instala dependencias (solo una vez).  |
| `npm run dev`     | Inicia el servidor de desarrollo.     |
| `npm run build`   | Genera la carpeta `build/` para producción. |

---

## Estructura del proyecto

- **`src/`** – Código fuente (componentes React, estilos, utilidades).
- **`public/`** – Archivos estáticos (se copian tal cual al build).
- **`index.html`** – Punto de entrada HTML.
- **`package.json`** – Dependencias y scripts del proyecto.
- **`docs/`** – Documentación adicional (ej. guía de traducciones).

---

## Documentación adicional

- **Traducciones (ES/EN):** ver [docs/TRADUCCIONES-IDIOMAS.md](docs/TRADUCCIONES-IDIOMAS.md) para modificar textos en español e inglés.

---

## Problemas frecuentes

- **`npm install` falla:** asegúrate de tener Node 18+ (`node -v`). Prueba borrar `node_modules` y `package-lock.json` y ejecutar de nuevo `npm install`.
- **El puerto 5173 está en uso:** Vite usará otro puerto (p. ej. 5174); revisa el mensaje en la terminal.
- **Cambios que no se ven:** en desarrollo, guarda los archivos y recarga el navegador; si usas un build previo, ejecuta de nuevo `npm run build`.
