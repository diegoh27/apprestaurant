# Server (Express + MySQL) 🔧

## Qué contiene
Backend construido con Express y **mysql2/promise** usando consultas SQL escritas a mano (sin ORM). Provee autenticación con JWT y hashing de contraseñas con bcrypt.

## Configuración
1. Copiar `.env.example` a `.env` y ajustar:

```
PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=restaurant_db
JWT_SECRET=your_jwt_secret
```

2. Instalar dependencias

```bash
npm install
```

3. Ejecutar el seeder (crea DB, tablas y datos de ejemplo)

```bash
npm run seed
```

4. Ejecutar servidor

```bash
npm run dev
# o npm start
```

Servidor por defecto: `http://localhost:4000`

## Endpoints principales
- Auth
  - POST `/api/auth/register` — registrar (name, email, password)
  - POST `/api/auth/login` — login (email, password)
  - GET `/api/auth/me` — info del usuario (protegido)

- Restaurants
  - GET `/api/restaurants`
  - GET `/api/restaurants/:id`
  - POST `/api/restaurants` (protegido)
  - PUT `/api/restaurants/:id` (protegido, owner/admin)
  - DELETE `/api/restaurants/:id` (protegido, owner/admin)

- Dishes
  - GET `/api/dishes` (acepta `?restaurantId=`)
  - GET `/api/dishes/:id`
  - POST `/api/dishes` (protegido, owner/admin)
  - PUT `/api/dishes/:id` (protegido, owner/admin)
  - DELETE `/api/dishes/:id` (protegido, owner/admin)

- Orders
  - POST `/api/orders` — crear pedido (payload: `restaurant_id`, `items` [{dish_id, quantity}])
  - GET `/api/orders` — listar (acepta `?userId=&restaurantId=`)
  - DELETE `/api/orders/:id` — borrar pedido (user/admin)

## Seeder y tablas
- DDL: `server/sql/tables.sql`
- Seeder: `server/seed.js` — crea dos usuarios (`admin@example.com`, `user@example.com`), restaurantes y platos.

## Notas de seguridad
- Guarda `JWT_SECRET` fuerte en `.env`.
- Los checks de permisos (owner/admin) son básicos; mejorar para producción.

---

¿Quieres que añada un `npm run start:prod` con `pm2` o que agregue un archivo SQL para cargar datos adicionales? 😄
