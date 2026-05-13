"use client";
// src/app/api/dashboard/denuncias/page.tsx
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Denuncia {
  id: string; tipo: string; estado: string; prioridad: number;
  categoria: string; descripcion_hechos: string; fecha_creacion: string;
  grado_implicado: string; paralelo_implicado: string; solicita_seguimiento: boolean;
  gravedad_sugerida: string;
}

const PCOLOR: Record<number, string> = { 1: "badge-critica", 2: "badge-alta", 3: "badge-media", 4: "badge-baja", 5: "badge-desahogo" };
const PLABEL: Record<number, string> = { 1: "Crítica", 2: "Alta", 3: "Media", 4: "Baja", 5: "Desahogo" };
const ECOLOR: Record<string, string> = { nueva: "badge-nueva", en_revision: "badge-en_revision", en_intervencion: "badge-en_intervencion", cerrada: "badge-cerrada", descartada: "badge-descartada" };

export default function DenunciasPage() {
  const router = useRouter();
  const [denuncias, setDenuncias] = useState<Denuncia[]>([]);
  const [loading, setLoading]     = useState(true);
  const [filtroEstado, setFE]     = useState("");
  const [filtroTipo,   setFT]     = useState("");

  async function cargar(estado?: string, tipo?: string) {
    setLoading(true);
    const p = new URLSearchParams();
    if (estado) p.set("estado", estado);
    if (tipo)   p.set("tipo",   tipo);
    const res = await fetch(`/api/denuncias?${p}`);
    setDenuncias(Array.isArray(await res.json().then(d => d)) ? await fetch(`/api/denuncias?${p}`).then(r => r.json()) : []);
    setLoading(false);
  }

  useEffect(() => {
    fetch("/api/denuncias").then(r => r.json()).then(d => { setDenuncias(Array.isArray(d) ? d : []); setLoading(false); });
  }, []);

  function filtrar(estado: string, tipo: string) {
    setFE(estado); setFT(tipo);
    setLoading(true);
    const p = new URLSearchParams();
    if (estado) p.set("estado", estado);
    if (tipo)   p.set("tipo",   tipo);
    fetch(`/api/denuncias?${p}`).then(r => r.json()).then(d => { setDenuncias(Array.isArray(d) ? d : []); setLoading(false); });
  }

  return (
    <div>
      <div className="vs-page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 className="vs-page-title">Denuncias</h1>
          <p className="vs-page-sub">Todos los reportes recibidos desde el bot de Telegram</p>
        </div>
        <span style={{ fontSize: 13, color: "var(--text-3)" }}>{denuncias.length} registros</span>
      </div>

      {/* Filtros */}
      <div className="vs-card" style={{ marginBottom: 20, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <select value={filtroEstado} onChange={(e) => filtrar(e.target.value, filtroTipo)} className="vs-select">
          <option value="">Todos los estados</option>
          <option value="nueva">Nueva</option>
          <option value="en_revision">En revisión</option>
          <option value="en_intervencion">En intervención</option>
          <option value="cerrada">Cerrada</option>
          <option value="descartada">Descartada</option>
        </select>
        <select value={filtroTipo} onChange={(e) => filtrar(filtroEstado, e.target.value)} className="vs-select">
          <option value="">Todos los tipos</option>
          <option value="formal">Formal (DECE)</option>
          <option value="desahogo">Desahogo</option>
        </select>
        {(filtroEstado || filtroTipo) && (
          <button onClick={() => filtrar("", "")} className="btn-secondary" style={{ padding: "8px 14px" }}>Limpiar</button>
        )}
      </div>

      {/* Tabla */}
      <div className="vs-card" style={{ padding: 0, overflow: "hidden" }}>
        {loading ? (
          <p style={{ textAlign: "center", padding: "48px 0", color: "var(--text-3)", fontSize: 13 }}>Cargando...</p>
        ) : denuncias.length === 0 ? (
          <p style={{ textAlign: "center", padding: "48px 0", color: "var(--text-3)", fontSize: 13 }}>Sin denuncias con esos filtros</p>
        ) : (
          <table className="vs-table">
            <thead>
              <tr>
                <th>Prioridad</th><th>Categoría</th><th>Descripción</th>
                <th>Grado</th><th>Estado</th><th>Tipo</th><th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              {denuncias.map((d) => (
                <tr key={d.id} onClick={() => router.push(`/dashboard/denuncias/${d.id}`)}>
                  <td><span className={`badge ${PCOLOR[d.prioridad] ?? ""}`}>{PLABEL[d.prioridad] ?? d.prioridad}</span></td>
                  <td style={{ fontWeight: 500, maxWidth: 140 }}>{d.categoria}</td>
                  <td style={{ color: "var(--text-2)", maxWidth: 220 }}>
                    <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {d.descripcion_hechos}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-3)" }}>{d.grado_implicado ?? "—"} {d.paralelo_implicado}</td>
                  <td><span className={`badge ${ECOLOR[d.estado] ?? ""}`}>{d.estado.replace("_", " ")}</span></td>
                  <td><span className={`badge ${d.tipo === "formal" ? "badge-formal" : "badge-desahogo-tipo"}`}>{d.tipo}</span></td>
                  <td style={{ color: "var(--text-3)", fontSize: 12, whiteSpace: "nowrap" }}>
                    {new Date(d.fecha_creacion).toLocaleDateString("es-EC", { day: "numeric", month: "short", year: "numeric" })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}