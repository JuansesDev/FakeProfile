# FakeProfile

Generador de perfiles parodia de LinkedIn. Cargos absurdos, lemas motivacionales y proyectos corporativos que suenan reales hasta que los lees con atención.

Todos los perfiles son inventados. Ninguna persona, empresa ni proyecto es real.

## Stack

- React 19 + Vite
- Tailwind CSS
- html-to-image (para descargar el perfil como PNG)

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Docker

```bash
docker build -t fakeprofile .
docker run -p 8080:80 fakeprofile
```

## Contribuir

Si tienes ideas para nuevas descripciones, proyectos, lemas o perfiles sin sentido, los PRs son bienvenidos. Las colecciones están todas en `src/App.jsx` al inicio del archivo (`descripciones`, `proyectosDB`, `lemas`, `experienciasDB`, etc). Solo agrega el tuyo al array que corresponda y abre un PR.

Mantén el tono: corporate-serio que parece real a primera vista, con la absurdidad escondida en los detalles. Evita chistes meta o referencias que rompan la cuarta pared.

## Licencia

MIT
