# Guía para explicar tu proyecto (Veterinaria)

## 1. Qué cambié y por qué

El backend **ya traía** el POST hecho (ruta, controlador y repositorio). Lo que faltaba era la parte de React:

| Archivo | Qué hice |
|---|---|
| `src/services/citasApi.ts` | Agregué `crearCita()`, que hace el `fetch` con método POST |
| `src/components/NewAppointmentForm.tsx` | **Nuevo.** El formulario (mascota, cliente, servicio, fecha, hora) |
| `src/pages/AppointmentPage.tsx` | El botón "+ Nueva cita" abre el formulario; al guardar, la cita nueva aparece en la lista. También muestra los errores (antes se guardaban pero nunca se veían) |
| `src/types/index.ts` | Agregué `fecha` y los 5 estados, igual que el backend |
| `src/data/citas.ts` | Lo borré: eran datos locales y la rúbrica los castiga |
| `backend/schema.sql` | **Nuevo.** Crea la base y la tabla `citas` |
| `backend/.env.example` | **Nuevo.** Ejemplo de variables para conectarse a MySQL |
| `controller` y `error.middleware` | Validé formato de fecha y hora, y que los errores internos no muestren detalles al usuario |

## 2. El recorrido de una solicitud (al guardar una cita)

1. **Formulario (React):** revisa que no haya campos vacíos y llama a `crearCita(datos)`.
2. **fetch:** manda un `POST http://localhost:3000/api/citas` con los datos en JSON.
3. **Express (`server.ts`):** `express.json()` convierte el JSON en `req.body`. `cors` permite que el frontend (puerto 5173) hable con el backend (puerto 3000).
4. **Ruta (`cita.routes.ts`):** `POST /` apunta a `registrarCita`, envuelta en `asyncHandler`.
5. **Controlador (`cita.controller.ts`):** valida los datos, revisa si el horario ya está ocupado y, si todo está bien, llama al repositorio.
6. **Repositorio (`cita.repository.ts`):** es el único que habla con MySQL. Hace el `INSERT` con `?` (consultas preparadas, para evitar inyección SQL) y luego busca la cita recién creada.
7. **Respuesta:** el controlador responde `201` con la cita. React la agrega a la lista y muestra "Cita registrada correctamente".

## 3. Las capas, en una frase cada una

- **Routes:** dice qué URL va a qué función.
- **Controller:** valida y decide (reglas del negocio).
- **Repository:** solo consultas a la base de datos.
- **asyncHandler / error.middleware:** manejo de errores en un solo lugar.

## 4. Manejo centralizado de errores (pregunta casi segura)

**Problema:** en Express 5 las funciones `async` pueden fallar y, si no atrapas el error, la petición se queda colgada.

**Solución:** `asyncHandler` recibe el controlador, lo ejecuta y, si falla, hace `.catch(next)`. `next(error)` manda el error al **middleware de errores** (`manejarErrores`), que está al final de `server.ts`.

Ahí se decide la respuesta:
- Si es un `AppError` (los que lanzo yo con `throw new AppError(400, "...")`), responde con su código y mensaje.
- Si es otra cosa (por ejemplo, MySQL caído), responde `500` con un mensaje genérico.

**Ventaja:** los controladores no necesitan `try/catch` en cada función; solo hacen `throw`.

## 5. Posibles preguntas del profesor

- **¿Para qué sirve `asyncHandler`?** Ver sección 4.
- **¿Por qué hay repository y no se hace el SQL en el controller?** Para separar responsabilidades: si cambia la base de datos, solo cambia el repositorio.
- **¿Qué hace `next` en `.catch(next)`?** Pasa el error al siguiente middleware de errores.
- **¿Qué significa 201, 400, 404, 409?** 201 creado, 400 datos inválidos, 404 no existe, 409 conflicto (horario ocupado).
- **¿Por qué se usa `?` en el SQL?** Evita inyección SQL.
- **¿Cómo compruebas que persiste?** Reinicio el backend (o recargo la página) y la cita sigue ahí; también la veo con `SELECT * FROM citas` en MySQL.
- **¿Para qué sirve CORS?** El navegador bloquea llamadas entre puertos distintos si el backend no lo permite.

## 6. Cómo probarlo antes de entregar

1. Crear una cita válida → aparece en la lista.
2. Recargar la página → sigue ahí.
3. Dejar un campo vacío → mensaje rojo.
4. Repetir fecha y hora de una cita activa → "Ya existe una cita activa en ese horario."
5. Confirmar una cita pendiente → cambia a "confirmada".
6. Apagar el backend y recargar → mensaje de error, la app no se rompe.
