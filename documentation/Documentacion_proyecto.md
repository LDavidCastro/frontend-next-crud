# Documentación del proyecto

## Resumen

Aplicación frontend construida con **Next.js 16 (App Router)**, **React 19**, **TypeScript** y **Tailwind CSS v4**. Se conecta a un backend REST en `http://localhost:3001` para autenticación mediante JWT y gestión de productos.

## Variables de entorno

Crear `.env.local` a partir de `.env.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

La variable debe comenzar con `NEXT_PUBLIC_` para estar disponible en el navegador, ya que el cliente API y los formularios se ejecutan del lado del cliente.

## Flujo de autenticación

1. **Registro** (`/register`): el usuario completa nombre, correo y contraseña. Se envía `POST /auth/register` con el payload `{ nombre, email, password }`.
2. **Inicio de sesión** (`/login`): se envía `POST /auth/login` con `{ email, password }`. Si el backend responde con `{ access_token, user? }`, el token se guarda en `localStorage` bajo la clave `token` y los datos del usuario bajo `user`.
3. **Rutas protegidas** (`AuthGuard`): verifica que exista un usuario en el contexto de autenticación; si no, redirige a `/login`.
4. **Cierre de sesión**: elimina `token` y `user` de `localStorage`, limpia el estado y redirige a `/login`.
5. **Cliente API** (`lib/api.ts`): Axios intercepta cada petición y adjunta automáticamente `Authorization: Bearer <token>` desde `localStorage`.

## Vistas

### `/`

Redirige automáticamente:

- A `/dashboard` si existe un token en `localStorage`.
- A `/login` si no hay sesión.

### `/login`

Formulario de acceso con correo y contraseña. Usa `AuthContext.login` y muestra errores del backend.

### `/register`

Formulario de registro con nombre, correo y contraseña. Al completarse con éxito redirige a `/login`.

### `/dashboard`

Ruta protegida que muestra:

- Barra superior con el nombre/correo del usuario y botón **Cerrar sesión**.
- Interfaz completa de CRUD para productos.

## CRUD de productos

Endpoints esperados (configurados en `lib/config.ts`):

| Acción   | Método | Endpoint              |
| -------- | ------ | --------------------- |
| Listar   | GET    | `/productos`          |
| Crear    | POST   | `/productos`          |
| Editar   | PATCH  | `/productos/:id`      |
| Eliminar | DELETE | `/productos/:id`      |

### Modelo de producto

```ts
interface Product {
  id: string;
  codigo: string;
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
}
```

### Componentes de productos

- `ProductTable`: tabla con código, nombre, descripción, precio, stock y acciones de editar/eliminar.
- `ProductFormModal`: modal con formulario para crear o editar un producto.
- `ConfirmDialog`: diálogo de confirmación antes de eliminar.

## Estructura del proyecto

```
app/
  layout.tsx            # Proveedor de autenticación envuelto en el layout raíz
  page.tsx              # Redirección inicial según sesión
  login/page.tsx        # Página de inicio de sesión
  register/page.tsx     # Página de registro
  dashboard/page.tsx    # Página protegida con AuthGuard
components/
  auth/                 # Formularios y guarda de autenticación
  dashboard/            # Contenido del dashboard
  products/             # Tabla, modal y diálogo de confirmación
contexts/
  AuthContext.tsx       # Estado global de autenticación
lib/
  api.ts                # Cliente Axios con interceptor de JWT
  config.ts             # URLs y endpoints centralizados
types/
  auth.ts               # Tipos de autenticación
  product.ts            # Tipos de productos
```

## Comandos de desarrollo

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # Construcción para producción
npm run lint      # ESLint con flat config
npx tsc --noEmit  # Verificación de tipos
```

## Notas importantes

- La autenticación se maneja completamente en el cliente; por eso las rutas protegidas usan `AuthGuard` con `'use client'`.
- `localStorage` no debe leerse en componentes de servidor ni durante la generación estática.
- La configuración de Tailwind v4 es CSS-first; no existe `tailwind.config.*`.
