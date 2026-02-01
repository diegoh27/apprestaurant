# Proyecto Restaurant (Backend + Frontend) 🍽️

**Resumen:** proyecto de ejemplo para universidad con **Express + MySQL** en el backend y **React + Vite + Tailwind + daisyUI** en el frontend. Autenticación con **JWT**, hashing con **bcrypt** y consultas SQL a mano (sin ORM).

---

## Estructura del repositorio
- `server/` — Backend (Express, MySQL)
- `client/` — Frontend (React + Vite + Tailwind + daisyUI)
- `server/sql/tables.sql` — DDL de las tablas
- `server/seed.js` — Seeder para crear datos iniciales

---

## Requisitos previos 🛠️
- Node.js (recomiendo 18+ o 20+). Verifica con `node -v`.
- MySQL corriendo localmente o accesible (usuario con permisos para crear DB si usas el seeder).

---

## Configuración y ejecución (flujo completo) ▶️

### 1) Backend
1. Abrir terminal y moverse a `server/`
2. Copiar y editar variables de entorno:

```bash
cd server
cp .env.example .env
# editar .env con DB_USER, DB_PASSWORD, JWT_SECRET, etc.
```

3. Instalar dependencias

```bash
npm install
```

4. Ejecutar el seeder (crea la BD, tablas y datos de ejemplo)

```bash
npm run seed
```

5. Levantar servidor en modo desarrollo

```bash
npm run dev
# o npm start
```

El servidor por defecto corre en `http://localhost:4000`.

---

### 2) Frontend
1. Abrir otra terminal y moverse a `client/`

```bash
cd client
```

2. Instalar dependencias

```bash
npm install
```

Si tienes errores con versiones de paquetes (ej. Tailwind), revisa el log y prueba ajustar la versión en `package.json` o eliminar `package-lock.json` y `node_modules` y volver a instalar.

3. Levantar la app de desarrollo

```bash
npm run dev
```

Vite normalmente sirve la app en `http://localhost:5173` (se mostrará en la consola).

---

## Flujo de uso (qué hace la app) 🔁
1. Regístrate con `Register` o usa las cuentas de ejemplo (seed):
   - `admin@example.com` / `adminpass` (role: admin)
   - `user@example.com` / `userpass` (role: user)
2. Haz login — el token JWT se guarda en `localStorage` como `token` y se incluye en las cabeceras para todas las llamadas.
3. Dashboard: lista de restaurantes (puedes ver detalles).
4. En la página del restaurante: ver platos, añadir al carrito y hacer checkout (crea un `order`).
5. `Manage Dishes` (solo usuarios autenticados): crear/editar/eliminar platos (solo el owner del restaurante o admin puede modificar).
6. `Orders`: ver y cancelar tus pedidos.

---

## Endpoints principales (resumen) 🔗
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Restaurants: `GET /api/restaurants`, `GET /api/restaurants/:id`, `POST /api/restaurants`, `PUT /api/restaurants/:id`, `DELETE /api/restaurants/:id`
- Dishes: `GET /api/dishes`, `GET /api/dishes/:id`, `POST /api/dishes`, `PUT /api/dishes/:id`, `DELETE /api/dishes/:id`
- Orders: `POST /api/orders`, `GET /api/orders`, `DELETE /api/orders/:id`

Todos los endpoints que requieren autenticación usan el header `Authorization: Bearer <token>`.

---

## Notas útiles & solución de problemas ⚠️
- Si `npm install` falla por versiones (ej: `No matching version found for tailwindcss`), ajusta la versión en `client/package.json` (usar `tailwindcss: "^3"` suele funcionar) y vuelve a ejecutar `npm install`.
- Si `vite` no se reconoce al correr `npm run dev`, asegúrate de haber corrido `npm install` en `client` y que `node_modules/.bin/vite` existe. También puedes usar `npx vite`.
- Si el seeder falla porque no tiene permisos para crear DB: crea la DB manualmente y ejecuta `tables.sql` (archivo en `server/sql/tables.sql`), o ajusta el usuario en `.env`.
- Revisar logs: Backend imprime errores en la consola; el seeder imprime mensajes al finalizar.

---

## Archivos clave para revisar 🔎
- `server/sql/tables.sql` — DDL de las 4 tablas (users, restaurants, dishes, orders)
- `server/seed.js` — Crea datos de ejemplo (admin + user + restaurantes + platos)
- `server/index.js` — Punto de entrada del servidor
- `client/src/services/api.js` — Instancia de Axios (baseURL y interceptor que añade JWT)

---

Si quieres, puedo generar una pequeña colección Postman o añadir documentación OpenAPI (Swagger) para que sea aún más fácil de probar. ¿Te gustaría que lo agregue? ✅
