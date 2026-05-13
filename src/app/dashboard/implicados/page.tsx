"use client";
// src/app/dashboard/implicados/page.tsx
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Implicado {
  id: string; nombre_completo: string; grado_actual: string; paralelo_actual: string;
  nivel_riesgo: string; total_denuncias_como_implicado: number;
  total_denuncias_graves: number; total_denuncias_criticas: number;
  total_acciones_correctivas: number; en_intervencion_activa: boolean;
  fecha_ultima_denuncia: string; tiene_proceso_ministerio: boolean;
  verificado_por_dece: boolean;
}

const RISK_CLASS: Record<string, string> = {
  critico: "risk-critico", alerta: "risk-alerta",
  seguimiento: "risk-seguimiento", sin_historial: "risk-sin_historial", cerrado: "risk-cerrado",
};
const RISK_LABEL: Record<string, string> = {
  critico: "Crítico", alerta: "Alerta", seguimiento: "Seguimiento",
  sin_historial: "Sin historial", cerrado: "Cerrado",
};

export default function ImplicadosPage() {
  const router = useRouter();
  const [implicados, setImplicados] = useState<Implicado[]>([]);
  const [loading, setLoading]       = useState(true);
  const [filtro, setFiltro]         = useState("");

  useEffect(() => {
    fetch("/api/implicados").then(r => r.json())
      .then(d => { setImplicados(Array.isArray(d) ? d : []); setLoading(false); });
  }, []);

  const filtrados = implicados.filter(i =>
    !filtro || i.nivel_riesgo === filtro
  );

  return (
    <div>
      <div className="vs-page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 className="vs-page-title">Estudiantes implicados</h1>
          <p className="vs-page-sub">Perfiles de riesgo gestionados por el DECE</p>
        </div>
        <button onClick={() => router.push("/dashboard/implicados/nuevo")} className="btn-primary">
          + Nuevo perfil
        </button>
      </div>

      {/* Filtros riesgo */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {["", "critico", "alerta", "seguimiento", "sin_historial", "cerrado"].map((r) => (
          <button key={r} onClick={() => setFiltro(r)}
            style={{ padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer",
              border: filtro === r ? "2px solid var(--navy)" : "1px solid var(--border)",
              background: filtro === r ? "var(--navy)" : "var(--surface)",
              color: filtro === r ? "#fff" : "var(--text-2)" }}>
            {r === "" ? "Todos" : RISK_LABEL[r]}
          </button>
        ))}
      </div>

      <div className="vs-card" style={{ padding: 0, overflow: "hidden" }}>
        {loading ? (
          <p style={{ textAlign: "center", padding: "48px 0", color: "var(--text-3)", fontSize: 13 }}>Cargando...</p>
        ) : filtrados.length === 0 ? (
          <p style={{ textAlign: "center", padding: "48px 0", color: "var(--text-3)", fontSize: 13 }}>
            No hay implicados registrados aún. El DECE los crea desde esta sección.
          </p>
        ) : (
          <table className="vs-table">
            <thead>
              <tr>
                <th>Riesgo</th><th>Estudiante</th><th>Grado</th>
                <th>Denuncias</th><th>Graves</th><th>Acciones</th>
                <th>Intervención</th><th>Última denuncia</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.map((i) => (
                <tr key={i.id} onClick={() => router.push(`/dashboard/implicados/${i.id}`)}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div className={`risk-dot ${RISK_CLASS[i.nivel_riesgo] ?? ""}`} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-2)" }}>
                        {RISK_LABEL[i.nivel_riesgo]}
                      </span>
                    </div>
                  </td>
                  <td>
                    <p style={{ fontWeight: 600, fontSize: 13 }}>{i.nombre_completo}</p>
                    {!i.verificado_por_dece && <p style={{ fontSize: 11, color: "var(--text-3)" }}>Sin verificar</p>}
                  </td>
                  <td style={{ color: "var(--text-3)" }}>{i.grado_actual ?? "—"} {i.paralelo_actual}</td>
                  <td style={{ fontWeight: 700, color: "var(--text)" }}>{i.total_denuncias_como_implicado}</td>
                  <td>
                    {i.total_denuncias_criticas > 0 && (
                      <span className="badge badge-critica">{i.total_denuncias_criticas} críticas</span>
                    )}
                    {i.total_denuncias_criticas === 0 && i.total_denuncias_graves > 0 && (
                      <span className="badge badge-alta">{i.total_denuncias_graves} graves</span>
                    )}
                    {i.total_denuncias_graves === 0 && i.total_denuncias_criticas === 0 && (
                      <span style={{ color: "var(--text-3)", fontSize: 12 }}>—</span>
                    )}
                  </td>
                  <td style={{ color: "var(--text-2)" }}>{i.total_acciones_correctivas}</td>
                  <td>
                    {i.en_intervencion_activa
                      ? <span className="badge" style={{ background: "#EFF6FF", color: "#1D4ED8" }}>Activa</span>
                      : <span style={{ color: "var(--text-3)", fontSize: 12 }}>No</span>}
                  </td>
                  <td style={{ color: "var(--text-3)", fontSize: 12 }}>
                    {i.fecha_ultima_denuncia
                      ? new Date(i.fecha_ultima_denuncia).toLocaleDateString("es-EC", { day: "numeric", month: "short" })
                      : "—"}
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