# Propuesta Interactiva

SPA romántica construida con React y una arquitectura organizada por capas para separar responsabilidades de dominio, aplicación, infraestructura y presentación.

## Tecnologías principales

- **React 18 + TypeScript** para la UI y tipado fuerte.
- **Vite** como bundler y servidor de desarrollo.
- **React Router (HashRouter)** para navegación compatible con GitHub Pages.
- **Zustand** para el estado global de la sesión de juego.
- **Tailwind CSS** para estilos utilitarios.
- **Framer Motion** para animaciones.

## Patrones y organización

- **Arquitectura en capas / estilo Clean Architecture**
  - `src/domain`: entidades y valores del dominio.
  - `src/application`: comandos, consultas y handlers (CQRS ligero).
  - `src/infrastructure`: repositorios y datos.
  - `src/presentation`: páginas y componentes de UI.
- **CQRS liviano** para separar comandos (mutaciones) y consultas (lecturas).
- **Estado centralizado** usando stores con Zustand.

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run deploy
```

## Deploy a GitHub Pages

El flujo automático está en `.github/workflows/deploy.yml` y publica el contenido de `dist/` en GitHub Pages. La base URL se toma desde `BASE_URL`, por lo que el workflow la configura como `/<repo-name>/` en tiempo de build.

Para un deploy manual puedes ejecutar:

```bash
npm run deploy
```
