# Rediseño visual Core Bancario

Objetivo: mejorar la presentación del frontend del Core Bancario para que combine con el Homebanking visual estilo Alfin Digital, sin tocar la lógica conectada al backend.

## Qué se modificó

- Paleta visual naranja, morado y crema.
- Logo interno `Alfin Core`.
- Landing interna para personal con carrusel visual.
- Login más limpio y listo para producción.
- Navbar, sidebar, cards, tablas, botones, formularios y KPIs con estilo moderno.
- Fondos visuales abstractos para que no aparezcan textos de maqueta.
- Se dejaron espacios para imágenes opcionales en `public/assets/core/`.

## Qué no se modificó

- Hooks.
- Servicios.
- Rutas principales.
- Acciones de botones conectadas al backend.
- Validaciones de permisos.
- Endpoints.

## Dónde poner imágenes

Carpeta:

```txt
public/assets/core/
```

Puedes usar PNG sin fondo o SVG. Si usas otros nombres, cambia el `src` en:

```txt
src/pages/HomePage.jsx
src/pages/LoginPage.jsx
```

La versión está preparada para producción: si falta una imagen, no se muestran rutas ni textos de maqueta en pantalla.
