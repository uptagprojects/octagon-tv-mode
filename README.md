# octagon-tv-mode

Cartelera informativa basada en Octagon API para modo TV de pantalla completa.

## Características

- Muestra un carrusel de tarjetas con las actividades más recientes de la API pública de Octagon
- La actividad actual se muestra a pantalla completa con el título y la descripción
- Cambia automáticamente de tarjeta cada 5 segundos
- Actualiza las actividades desde la API cada 30 segundos
- Diseño optimizado para visualización en televisores

## Desarrollo

### Requisitos previos

- Node.js 18 o superior
- npm

### Instalación

```bash
npm install
```

### Ejecutar en modo desarrollo

```bash
npm run dev
```

### Construir para producción

```bash
npm run build
```

### Vista previa de la versión de producción

```bash
npm run preview
```

## Tecnologías

- [Astro](https://astro.build/) - Framework web
- TypeScript - Tipado estático

## API

Este proyecto consume la API pública de Octagon disponible en `https://pnfi.alwaysdata.net/api/activities`.

La documentación de la API está disponible en: https://github.com/uptagprojects/octagon/blob/main/docs/public_api.yml
