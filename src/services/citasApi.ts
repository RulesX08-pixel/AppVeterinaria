import type { Cita, EstadoCita, NuevaCita } from "../types";

const API_URL = "http://localhost:3000/api/citas";

export async function obtenerCitas(): Promise<Cita[]> {
  const respuesta = await fetch(API_URL);
  if (!respuesta.ok) throw new Error("No fue posible consultar las citas.");
  return respuesta.json();
}

// POST /api/citas -> manda la nueva cita al backend y devuelve la que se guardó
export async function crearCita(datos: NuevaCita): Promise<Cita> {
  const respuesta = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });

  const resultado = await respuesta.json();
  // Si el backend responde 400 o 409, mostramos su mensaje al usuario
  if (!respuesta.ok) throw new Error(resultado.mensaje);
  return resultado.cita;
}

export async function actualizarEstado(
  id: number, estado: EstadoCita,
): Promise<Cita> {
  const respuesta = await fetch(`${API_URL}/${id}/estado`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ estado }),
  });

  const resultado = await respuesta.json();
  if (!respuesta.ok) throw new Error(resultado.mensaje);
  return resultado.cita;
}
