# Cambios de usuarios y permisos para Estrado

Archivo principal listo: `simulador-debates-usuarios.jsx`.

## Qué agrega

- Registro abierto: cualquier persona puede crear cuenta con correo y contraseña.
- Base de datos local en `localStorage` usando la clave `estrado:user-db:v1`.
- Inicio de sesión con sesión persistente.
- Cuenta administradora inicial:
  - Correo: `admin@estrado.cl`
  - Contraseña: `Admin2026!`
- Panel interno **Usuarios** visible solo para cuentas con permiso `Panel usuarios`.
- Filtros por:
  - nombre/correo/dominio,
  - rol,
  - estado,
  - tipo de correo público o institucional/propio,
  - extensión final: `.com`, `.cl`, `.org`, etc.
- Edición de:
  - rol: Estudiante, Profesor, Administrador,
  - estado: activo, pendiente, bloqueado,
  - permisos específicos: Simulador, Práctica oral, Detección IA, Panel usuarios.

## Cómo instalarlo en el proyecto

1. Copia `simulador-debates-usuarios.jsx` sobre el componente principal que estés usando como App, normalmente `src/App.jsx` o `src/main.jsx` según cómo hayas organizado el proyecto.
2. Ejecuta:

```bash
pnpm dev
```

3. Entra con `admin@estrado.cl` / `Admin2026!`.
4. Abre la pestaña **Usuarios** y prueba crear una cuenta nueva desde la pantalla de registro.
5. Para generar APK:

```bash
pnpm apk
```

## Importante para producción

Esta versión usa una base local dentro del dispositivo. Sirve para prototipo, demo o APK cerrado. Si quieres que todos los usuarios de distintos celulares compartan una misma base central, debes conectar un backend real como Supabase, Firebase o una API propia con PostgreSQL/MySQL.

La estructura recomendada para producción es:

- `users`: id, email, name, role, status, domain, provider, final_extension, email_type, created_at, updated_at.
- `permissions`: user_id, simulator, oratory, ai_detection, user_admin.
- `auth`: gestionado por Supabase/Firebase/Auth propio, nunca solo localStorage.
