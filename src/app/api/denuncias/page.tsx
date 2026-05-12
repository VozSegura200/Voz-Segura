"use client";
// src/app/dashboard/denuncias/page.tsx
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const PRIORIDAD_COLOR: Record<number, string> = {
  1: "bg-red-100 text-red-700", 2: "bg-orange-100 text-orange-700",
  3: "bg-yellow-100 text-yellow-700", 4: "bg-blue-100 text-blue-700",
  5: "bg-slate-100 text-slate-500",
};
const PRIORIDAD_LABEL: Record<number, string> = {
  1: "Crítica", 2: "Alta", 3: "Media", 4: "Baja", 5: "Desahogo",
};
const ESTADO_COLOR: Record<string, string> = {
  nueva: "bg-red-50 text-red-600", en_revision: "bg-yellow-50 text-yellow-700",
  en_intervencion: "bg-blue-50 text-blue-700", cerrada: "bg-green-50 text-green-700",
  descartada: "bg-slate-50 text-slate-400",
};

interface Denuncia {
  id: string; tipo: string; estado: string; prioridad: number;
  categoria: string; descripcion_hechos: string; fecha_creacion: string;
  grado_implicado: string; paralelo_implicado: string; solicita_seguimiento: boolean;
}

export default function DenunciasPage() {
  const router = useRouter();
  const [denuncias, setDenuncias]       = useState<Denuncia[]>([]);
  const [loading, setLoading]           = useState(true);
  const [filtroEstado, setFiltroEstado] = useState("");
  const [filtroTipo,   setFiltroTipo]   = useState("");

  async function cargar(estado?: string, tipo?: string) {
    setLoading(true);
    const params = new URLSearchParams();
    if (estado) params.set("estado", estado);
    if (tipo)   params.set("tipo",   tipo);
    const res  = await fetch(`/api/denuncias?${params}`);
    const data = await res.json();
    setDenuncias(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  useEffect(() => { cargar(); }, []);

  function aplicarFiltros(estado: string, tipo: string) {
    setFiltroEstado(estado);
    setFiltroTipo(tipo);
    cargar(estado || undefined, tipo || undefined);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-4">
        <button onClick={() => router.push("/dashboard")} className="text-slate-400 hover:text-slate-700 text-sm">← Inicio</button>
        <h1 className="text-lg font-bold text-slate-800">Denuncias</h1>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-3 mb-6">
          <select value={filtroEstado} onChange={(e) => aplicarFiltros(e.target.value, filtroTipo)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
            <option value="">Todos los estados</option>
            <option value="nueva">Nueva</option>
            <option value="en_revision">En revisión</option>
            <option value="en_intervencion">En intervención</option>
            <option value="cerrada">Cerrada</option>
            <option value="descartada">Descartada</option>
          </select>
          <select value={filtroTipo} onChange={(e) => aplicarFiltros(filtroEstado, e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white">
            <option value="">Todos los tipos</option>
            <option value="formal">Formal (DECE)</option>
            <option value="desahogo">Desahogo</option>
          </select>
          {(filtroEstado || filtroTipo) && (
            <button onClick={() => aplicarFiltros("", "")} className="text-sm text-red-500 hover:underline">Limpiar</button>
          )}
          <span className="ml-auto text-sm text-slate-400">{denuncias.length} resultado(s)</span>
        </div>

        {loading ? (
          <p className="text-center text-slate-400 py-16">Cargando...</p>
        ) : denuncias.length === 0 ? (
          <p className="text-center text-slate-400 py-16">No hay denuncias con esos filtros</p>
        ) : (
          <div className="space-y-3">
            {denuncias.map((d) => (
              <div key={d.id} onClick={() => router.push(`/dashboard/denuncias/${d.id}`)}
                className="bg-white rounded-xl border border-slate-200 p-5 cursor-pointer hover:border-blue-300 hover:shadow-sm transition-all">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${PRIORIDAD_COLOR[d.prioridad] ?? ""}`}>
                        {PRIORIDAD_LABEL[d.prioridad] ?? String(d.prioridad)}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ESTADO_COLOR[d.estado] ?? ""}`}>
                        {d.estado.replace("_", " ")}
                      </span>
                      {d.tipo === "formal" && <span className="text-xs px-2 py-0.5 rounded-full bg-purple-50 text-purple-600">DECE</span>}
                      {d.solicita_seguimiento && <span className="text-xs px-2 py-0.5 rounded-full bg-green-50 text-green-600">Con seguimiento</span>}
                    </div>
                    <p className="text-sm font-semibold text-slate-700">{d.categoria}</p>
                    <p className="text-xs text-slate-500 mt-1 truncate">{d.descripcion_hechos}</p>
                    <p className="text-xs text-slate-400 mt-2">
                      {d.grado_implicado ? `${d.grado_implicado} ${d.paralelo_implicado ?? ""}` : "Grado no especificado"}
                      {" · "}
                      {new Date(d.fecha_creacion).toLocaleDateString("es-EC", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                  <span className="text-slate-300 text-lg">→</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}