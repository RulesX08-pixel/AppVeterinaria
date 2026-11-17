import { useState, type FormEvent } from "react";
import type { NuevaCita } from "../types";

type Props = {
  onGuardar: (datos: NuevaCita) => Promise<void>;
  onCancelar: () => void;
};

const vacio: NuevaCita = {
  mascota: "", cliente: "", servicio: "", fecha: "", hora: "",
};

const claseInput =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 " +
  "focus:outline-none focus:ring-4 focus:ring-teal-200";

export function NewAppointmentForm({ onGuardar, onCancelar }: Props) {
  const [datos, setDatos] = useState<NuevaCita>(vacio);
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  function cambiar(campo: keyof NuevaCita, valor: string) {
    setDatos((actuales) => ({ ...actuales, [campo]: valor }));
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setError("");

    // Validación en el frontend (el backend vuelve a validar)
    const hayVacios = Object.values(datos).some((v) => v.trim() === "");
    if (hayVacios) {
      setError("Todos los campos son obligatorios.");
      return;
    }

    try {
      setGuardando(true);
      await onGuardar(datos); // si el backend rechaza, cae en el catch
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo guardar.");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={enviar}
        noValidate
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
      >
        <h3 className="text-xl font-bold text-slate-900">Nueva cita</h3>

        <div className="mt-4 grid gap-4">
          <label className="block font-semibold text-slate-700">
            Mascota
            <input className={claseInput} value={datos.mascota}
              onChange={(e) => cambiar("mascota", e.target.value)} />
          </label>
          <label className="block font-semibold text-slate-700">
            Cliente
            <input className={claseInput} value={datos.cliente}
              onChange={(e) => cambiar("cliente", e.target.value)} />
          </label>
          <label className="block font-semibold text-slate-700">
            Servicio
            <input className={claseInput} value={datos.servicio}
              onChange={(e) => cambiar("servicio", e.target.value)} />
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className="block font-semibold text-slate-700">
              Fecha
              <input type="date" className={claseInput} value={datos.fecha}
                onChange={(e) => cambiar("fecha", e.target.value)} />
            </label>
            <label className="block font-semibold text-slate-700">
              Hora
              <input type="time" className={claseInput} value={datos.hora}
                onChange={(e) => cambiar("hora", e.target.value)} />
            </label>
          </div>
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-red-100 px-4 py-3 text-red-800">
            {error}
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onCancelar} disabled={guardando}
            className="rounded-xl px-4 py-2 font-semibold text-slate-700 hover:bg-slate-100">
            Cancelar
          </button>
          <button type="submit" disabled={guardando}
            className="rounded-xl bg-teal-700 px-5 py-2 font-semibold text-white hover:bg-teal-800 disabled:opacity-60">
            {guardando ? "Guardando..." : "Guardar cita"}
          </button>
        </div>
      </form>
    </div>
  );
}
