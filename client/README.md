# Client (React + Vite + Tailwind + daisyUI) 🎨

## Configuración
1. Ir a la carpeta `client`

```bash
cd client
npm install
```

2. Ejecutar en modo desarrollo

```bash
npm run dev
```

La app funcionará normalmente en `http://localhost:5173` (puede variar y Vite mostrará la URL en consola).

## Flujo de uso
- Login / Register (token guardado en `localStorage` como `token`).
- Dashboard: ver restaurantes.
- Restaurant detail: ver platos, añadir al carrito y realizar checkout (llama a `POST /api/orders`).
- Manage Dishes: CRUD de platos (requiere autenticación y ser owner o admin).
- Orders: ver y cancelar pedidos de tu usuario.

## Configuración de la API
La base URL y el interceptor están en `client/src/services/api.js`.

## Problemas comunes y soluciones
- Error durante `npm install` por `tailwindcss` o versiones: prueba cambiar la versión en `package.json` (por ejemplo `"tailwindcss": "^3"`) y luego `npm install` otra vez. También ayuda borrar `node_modules` y `package-lock.json` y reintentar.
- `vite` no se reconoce al correr `npm run dev`: asegúrate de haber corrido `npm install` y que `node_modules/.bin/vite` exista; alternativamente usa `npx vite`.

## Archivos importantes
- `src/services/api.js` — instancia de Axios (token en headers)
- `src/pages/*` — páginas principales (Login, Register, Dashboard, RestaurantDetail, DishesAdmin, Orders)

---

## Guía UX / UI — Flujo y patrones (rápido) 🎯
A continuación encontrarás una guía concisa para el flujo, componentes y comportamiento de la interfaz. Útil para entregar al profesor o para seguir desarrollando la UI.

### Objetivo
- **Facilitar pedidos**: permitir a usuarios explorar restaurantes, seleccionar platos, crear pedidos y administrarlos. Los propietarios/admins pueden gestionar platos.

### Personas (usuarios)
- **Usuario**: busca restaurantes, añade platos al carrito, hace checkout y ve/gestiona sus pedidos.
- **Owner / Admin**: gestiona restaurantes y platos (CRUD), ve pedidos relacionados.

### Flujos principales
1. **Registro / Login** ✅
   - Formularios simples (name/email/password).
   - Al login, guardar JWT en `localStorage` y redirigir al Dashboard.
2. **Explorar restaurantes** ✅
   - Tarjetas con nombre, descripción y botón `View` → detalle.
3. **Detalle de restaurante y carrito** ✅
   - Lista de platos (cards). Botón `Add` añade al carrito.
   - Panel de carrito con cantidad, total, botones +/-, `Checkout` que crea `POST /api/orders`.
4. **Manage Dishes (owner/admin)** ✅
   - Página con lista, `New Dish` abre modal `DishForm` (crear/editar).
5. **Pedidos** ✅
   - Página `Orders` muestra pedidos del usuario; permite cancelar (DELETE).

### Componentes y patrones UI
- **Nav**: accesos a Dashboard, Login/Register o (si está autenticado) Orders y Manage Dishes.
- **Cards**: restaurantes y platos; mantener acciones claras (View / Add / Edit / Delete).
- **Forms**: inputs con validación mínima y mensajes de error inline.
- **Modals**: para crear/editar platos (usar `DishForm`).
- **Toasts / Alerts**: usar alertas para confirmaciones, errores y éxito.

### Micro-interacciones y accesibilidad
- Mostrar loaders en peticiones async y deshabilitar botones mientras se procesa.
- Mensajes de error claros (ej: "Email ya registrado", "Dish not available").
- Formularios navegables por teclado, etiquetas `label` y `aria` donde aplique.

### Responsive & temas
- Diseño responsive: 1 columna en móvil, 2-3 columnas en desktop.
- Usa `daisyUI` themes para mantener consistencia; puedes añadir `dark` si quieres.

### Recomendaciones de mejora (opcional)
- Añadir confirmaciones modales al borrar recursos.
- Validaciones más estrictas en backend y frontend.
- Agregar una pequeña colección de pruebas (Postman / HTTP) y un README de tests manuales.

---

¿Quieres que genere wireframes simples (PNG/SVG) o una pequeña colección Postman para los endpoints? ✏️
