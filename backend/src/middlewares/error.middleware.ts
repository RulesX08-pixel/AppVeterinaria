import type { ErrorRequestHandler, RequestHandler } from "express";

export class AppError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export const rutaNoEncontrada: RequestHandler = (req, res) => {
  res.status(404).json({
    mensaje: `No existe la ruta ${req.method} ${req.path}`,
  });
};

export const manejarErrores: ErrorRequestHandler = (
  error, _req, res, _next,
) => {
  console.error(error);

  // Errores que nosotros lanzamos a propósito (400, 404, 409...)
  if (error instanceof AppError) {
    res.status(error.status).json({ mensaje: error.message });
    return;
  }

  // JSON mal escrito en el body: Express lo marca como 400
  if (error instanceof SyntaxError && "body" in error) {
    res.status(400).json({ mensaje: "El JSON enviado no es válido." });
    return;
  }

  // Cualquier otra cosa (por ejemplo, la base de datos caída):
  // no mostramos detalles internos al usuario
  res.status(500).json({ mensaje: "Error interno del servidor." });
};
