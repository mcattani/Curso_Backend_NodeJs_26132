# Curso Backend Node.js - Comisión 26132

[![GitHub Repo](https://img.shields.io/badge/github-Curso_Backend_NodeJs_26132-blue?logo=github)](https://github.com/mcattani/Curso_Backend_NodeJs_26132)
[![Node.js](https://img.shields.io/badge/node-%3E%3D14-brightgreen?logo=node.js)](https://nodejs.org/)
[![Vercel](https://img.shields.io/badge/deploy-vercel-lightgrey?logo=vercel)](https://vercel.com/)

Descripción
-----------
Proyecto desarrollado para el Curso Backend Node.js — Comisión 26132. API REST con Express que expone rutas para manejo de productos y autenticación mediante JWT. La persistencia se realiza con Firebase (Firestore). 

Contenido
--------
- **Requerimientos**: se implementan los puntos solicitados por el curso (servidor Express, rutas, controladores, servicios, modelos, JWT, Firestore y configuración para despliegue).

Requisitos
---------
- Node.js >= 14
- npm
- Cuenta de Firebase (Firestore) y proyecto configurado
- Cuenta en Vercel para despliegue

Instalación local
-----------------
Clona el repositorio y sigue estos pasos:

```bash
git clone https://github.com/mcattani/Curso_Backend_NodeJs_26132.git
cd Curso_Backend_NodeJs_26132
npm install
```

Variables de entorno
--------------------
Crea un archivo `.env` en la raíz con las siguientes variables:

```
JWT_SECRET_KEY=tu_clave_secreta
FIREBASE_API_KEY=...
FIREBASE_AUTH_DOMAIN=...
FIREBASE_PROJECT_ID=...
FIREBASE_STORAGE_BUCKET=...
FIREBASE_MESSAGING_SENDER_ID=...
FIREBASE_APP_ID=...
```

Scripts
-------
- `npm run start` — ejecuta `node index.js` (producción)
- `npm run dev` — ejecuta `nodemon index.js` (desarrollo)

Estructura del proyecto
-----------------------
Ejemplo de estructura (resumida):

- `index.js` — punto de entrada del servidor
- `package.json`
- `vercel.json` — configuración de despliegue (opcional)
- `src/`
  - `controllers/` — lógica de los endpoints (`auth.controller.js`, `products.controller.js`)
  - `routes/` — definiciones de rutas (`auth.routes.js`, `products.routes.js`)
  - `models/` — acceso y mapeo de datos (`products.models.js`)
  - `services/` — lógica de negocio y llamadas a modelos (`products.service.js`)
  - `middleware/` — middlewares (`authMiddleware.js`, `loggerMiddleware.js`, `notFoundMiddleware.js`)
  - `data/` — configuración de Firebase (`data.firebase.js`)
  - `utils/` — utilidades como `token-generator.js`

Rutas disponibles
-----------------
Autenticación:
- `POST /auth/login` — recibe `{ email, password }` y devuelve `{ token }` si las credenciales coinciden (usuario hardcodeado en el ejemplo).

Rutas protegidas (requieren `Authorization: Bearer <token>`):
- `GET /api/products` — devuelve todos los productos
- `GET /api/products/:id` — devuelve producto por id
- `POST /api/products/create` — crea un producto (envía JSON en el body)
- `PUT /api/products/:id` — actualiza un producto
- `DELETE /api/products/:id` — elimina un producto

Pruebas con Postman
-------------------
- Método: `POST`
- URL: `https://<tu-dominio>.vercel.app/auth/login`
- Headers: `Content-Type: application/json`
- Body (raw JSON):

```json
{
  "email": "user@email.com",
  "password": "Prueba123!"
}
```

Copiar el token de la respuesta y usarlo en `Authorization: Bearer <token>` para las rutas bajo `/api`.

Mapeo con los requerimientos del curso
------------------------------------
- Requerimiento #1: Configuración inicial — implementado (`index.js`, `package.json` con `type: "module"`, scripts `start` y `dev`).
- Requerimiento #2: Dependencias — `express`, `cors`, `body-parser`, `dotenv`, `firebase`, `jsonwebtoken` están presentes en `package.json`.
- Requerimiento #3: Servidor y middlewares — CORS, body-parser, middleware de 404 y logger están implementados.
- Requerimiento #4: Rutas — `products.routes.js` y `auth.routes.js` definidas.
- Requerimiento #5/6: Controladores, servicios y modelos — existen carpetas y archivos para controladores, servicios y modelos que interactúan con Firestore.
- Requerimiento #7: JWT y middleware de autenticación — `token-generator.js` y `authMiddleware.js` presentes y usados.
- Requerimiento #8: Vercel — hay un `vercel.json` en el repo.

## Autor

Mariano C. - Comisión 26132