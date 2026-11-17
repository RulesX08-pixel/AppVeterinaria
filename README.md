# Veterinaria Huellitas — Demo full stack de citas

React (frontend) + Express (backend) + MySQL (base de datos).

## Cómo ejecutarlo

1. **MySQL:** debe estar instalado y encendido (MySQL Server o XAMPP).
2. **Backend:** copiar `backend/.env.example` a `backend/.env` y poner tu usuario
   y contraseña de MySQL. Luego:
   ```
   cd backend
   npm install
   npm run setup-db   # crea la base "veterinaria_db" y la tabla "citas"
   npm run dev        # http://localhost:3000
   ```
3. **Frontend:** en otra terminal, desde la raíz:
   ```
   npm install
   npm run dev      # http://localhost:5173
   ```

## Qué hace
- Lista las citas (`GET /api/citas`)
- Confirma citas pendientes (`PATCH /api/citas/:id/estado`)
- Registra citas nuevas con el botón **+ Nueva cita** (`POST /api/citas`)
- Valida los datos y muestra los errores al usuario (campos vacíos, fecha u hora inválida, horario ocupado)

## Estructura del backend
`routes` → `controllers` → `repositories` → MySQL, con `utils/asyncHandler.ts`
y `middlewares/error.middleware.ts` para manejar los errores en un solo lugar.
