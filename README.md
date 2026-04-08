# FakeProfile

Generador de perfiles **parodia** de LinkedIn. Cargos absurdos, lemas motivacionales, ubicaciones en paraísos fiscales y proyectos corporativos que suenan reales hasta que los lees con atención.

> Todos los perfiles son **100% inventados**. Ninguna persona, empresa ni proyecto que aparezca es real. Es sátira al ecosistema corporativo que vive en LinkedIn.

---

## ✨ Features

- 🎲 Más de **3.000 millones** de combinaciones únicas (50 nombres × 50 apellidos × 30 descripciones × 30 proyectos × 35 lemas × ...)
- 🖼️ Avatar y portada aleatorios cargados a través de `randomuser.me` y `picsum.photos`
- 📸 Descarga del perfil generado como imagen **PNG** lista para compartir
- 💨 Loader con mensajes random tipo *"Pivotando hacia el éxito..."* para que la espera sea parte del chiste
- 🎨 UI fiel a LinkedIn dark mode
- ⚡ Build súper liviano servido con Nginx en producción

---

## 🛠️ Stack

- **React 19** + **Vite**
- **Tailwind CSS**
- **lucide-react** (iconos)
- **html-to-image** (captura del perfil como PNG sin los bugs de html2canvas)
- **Nginx** (producción)

---

## 🚀 Desarrollo local

```bash
npm install
npm run dev
```

El servidor de Vite levanta en `http://localhost:5173`.

### Build de producción

```bash
npm run build
npm run preview
```

---

## 🐳 Deploy con Docker

El repo incluye `Dockerfile` y `nginx.conf` listos para producción.

```bash
docker build -t fakeprofile .
docker run -p 8080:80 fakeprofile
```

Abrí `http://localhost:8080`.

### Deploy en Dokploy / Coolify / etc.

1. Conectá el repo de GitHub.
2. Build Type: **Dockerfile**.
3. Puerto expuesto: **80**.
4. Deploy.

---

## 📁 Estructura

```
.
├── Dockerfile
├── nginx.conf
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── public/
└── src/
    ├── App.jsx        # Toda la app: bases de datos + UI
    ├── main.jsx
    └── index.css
```

---

## ⚠️ Disclaimer

Este proyecto es **sátira**. No tiene relación oficial con LinkedIn ni con ninguna persona, empresa o universidad mencionada en sus colecciones de datos. Si te ofende, probablemente tu perfil de LinkedIn real lo necesita.

---

## 📄 Licencia

MIT
