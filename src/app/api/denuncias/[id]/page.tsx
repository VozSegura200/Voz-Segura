"use client";
// src/app/dashboard/denuncias/[id]/page.tsx
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

const ESTADO_OPCIONES = [
  { value: "nueva",           label: "Nueva" },
  { value: "en_revision",     label: "En revisión" },
  { value: "en_intervencion", label: "En intervención" },
  { value: "cerrada",         label: "Cerrada" },
  { value: "descartada",      label: "Descartada" },
];
const PRIORIDAD_COLOR: Record<number, string> = {
  1: "bg-red-100 text-red-700", 2: "bg-orange-100 text-orange-700",
  3: "bg-yellow-100 text-yellow-700", 4: "bg-blue-100 text-blue-700",
  5: "bg-slate-100 text-slate-500",
};
const PRIORIDAD_LABEL: Record<number, string> = {
  1: "Crítica", 2: "Alta", 3: "Media", 4: "Baja", 5: "Desahogo",
};

interface HistorialItem {
  id: string; accion: string; nota_interna: string;
  estado_nuevo: string; usuario_nombre: string; fecha_registro: string;
}
interface Denuncia {
  id: string; tipo: string; estado: string; prioridad: number;
  score_confiabilidad: number; solicita_seguimiento: boolean;
  categoria: string; gravedad_sugerida: string;
  grado_implicado: string; paralelo_implicado: string;
  lugar_incidente: string; recurrencia: string;
  descripcion_hechos: string; fecha_creacion: string;
  historial: HistorialItem[];
}

export default function DetalleDenunciaPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();

  const [denuncia, setDenuncia]       = useState<Denuncia | null>(null);
  const [loading, setLoading]         = useState(true);
  const [nota, setNota]               = useState("");
  const [nuevoEstado, setNuevoEstado] = useState("");
  const [guardando, setGuardando]     = useState(false);
  const [msg, setMsg]                 = useState("");

  async function cargar() {
    const res  = await fetch(`/api/denuncias/${id}`);
    const data = await res.json() as Denuncia;
    setDenuncia(data);
    setNuevoEstado(data.estado);
    setLoading(false);
  }

  useEffect(() => { cargar(); }, [id]);

  async function cambiarEstado() {
    if (!nuevoEstado || nuevoEstado === denuncia?.estado) return;
    setGuardando(true);
    await fetch(`/api/denuncias/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ accion: "cambiar_estado", estado: nuevoEstado, nota }),
    });
    setNota(""); setMsg("Estado actualizado");
    await cargar(); setGuardando(false);
    setTimeout(() => setMsg(""), 3000);
  }

  async function enviarNota() {
    if (!nota.trim()) return;
    setGuardando(true);
    await fetch(`/api/denuncias/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ accion: "agregar_nota", nota }),
    });
    setNota(""); setMsg("Nota guardada");
    await cargar(); setGuardando(false);
    setTimeout(() => setMsg(""), 3000);
  }

  if (loading) return <p className="text-center py-20 text-slate-400">Cargando...</p>;
  if (!denuncia) return <p className="text-center py-20 text-slate-400">No encontrada</p>;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-4">
        <button onClick={() => router.push("/dashboard/denuncias")} className="text-slate-400 hover:text-slate-700 text-sm">← Denuncias</button>
        <h1 className="text-lg font-bold text-slate-800">Detalle de denuncia</h1>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${PRIORIDAD_COLOR[denuncia.prioridad] ?? ""}`}>
              {PRIORIDAD_LABEL[denuncia.prioridad] ?? String(denuncia.prioridad)}
            </span>
            <span className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600">
              {denuncia.tipo === "formal" ? "Formal — DECE" : "Desahogo"}
            </span>
            {denuncia.solicita_seguimiento && <span className="text-xs px-2 py-1 rounded-full bg-green-50 text-green-700">Solicita seguimiento</span>}
            <span className="text-xs px-2 py-1 rounded-full bg-slate-50 text-slate-500 ml-auto">
              Confiabilidad: {denuncia.score_confiabilidad}/100
            </span>
          </div>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div><p className="text-slate-400">Categoría</p><p className="font-medium text-slate-700">{denuncia.categoria}</p></div>
            <div><p className="text-slate-400">Gravedad</p><p className="font-medium text-slate-700">{denuncia.gravedad_sugerida}</p></div>
            <div><p className="text-slate-400">Grado</p><p className="font-medium text-slate-700">{denuncia.grado_implicado ?? "No especificado"} {denuncia.paralelo_implicado}</p></div>
            <div><p className="text-slate-400">Lugar</p><p className="font-medium text-slate-700">{denuncia.lugar_incidente ?? "No especificado"}</p></div>
            <div><p className="text-slate-400">Frecuencia</p><p className="font-medium text-slate-700">{denuncia.recurrencia ?? "No especificado"}</p></div>
            <div><p className="text-slate-400">Fecha</p><p className="font-medium text-slate-700">
              {new Date(denuncia.fecha_creacion).toLocaleDateString("es-EC", { day: "numeric", month: "long", year: "numeric" })}
            </p></div>
          </div>
          <div>
            <p className="text-slate-400 text-sm">Descripción</p>
            <p className="mt-1 text-sm text-slate-700 bg-slate-50 rounded-lg p-4 leading-relaxed">{denuncia.descripcion_hechos}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Gestionar</h2>
          <div className="space-y-3">
            <div className="flex gap-3">
              <select value={nuevoEstado} onChange={(e) => setNuevoEstado(e.target.value)}
                className="border border-slate-300 rounded-lg px-3 py-2 text-sm flex-1">
                {ESTADO_OPCIONES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <button onClick={cambiarEstado} disabled={guardando || nuevoEstado === denuncia.estado}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-sm px-4 py-2 rounded-lg">
                Cambiar estado
              </button>
            </div>
            <textarea value={nota} onChange={(e) => setNota(e.target.value)} rows={3}
              placeholder="Nota interna..."
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm resize-none" />
            <div className="flex justify-between items-center">
              <p className="text-sm text-green-600">{msg}</p>
              <button onClick={enviarNota} disabled={guardando || !nota.trim()}
                className="bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 text-sm px-4 py-2 rounded-lg">
                Solo guardar nota
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Historial</h2>
          {denuncia.historial.length === 0 ? (
            <p className="text-sm text-slate-400">Sin actividad</p>
          ) : (
            <div className="space-y-3">
              {denuncia.historial.map((h) => (
                <div key={h.id} className="flex gap-3 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0" />
                  <div>
                    <p className="text-slate-600">
                      <span className="font-medium">{h.usuario_nombre ?? "Sistema"}</span>
                      {" — "}
                      {h.accion === "cambio_estado"
                        ? `Cambió estado a "${h.estado_nuevo?.replace("_", " ")}"`
                        : "Agregó nota"}
                    </p>
                    {h.nota_interna && <p className="text-slate-500 mt-0.5">{h.nota_interna}</p>}
                    <p className="text-slate-400 text-xs mt-0.5">
                      {new Date(h.fecha_registro).toLocaleString("es-EC")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}