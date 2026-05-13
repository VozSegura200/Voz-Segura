"use client";
// src/components/DashboardHome.tsx
import { useRouter } from "next/navigation";

interface StatsTotales { total: number; nuevas: number; en_revision: number; en_intervencion: number; cerradas: number; formales: number; desahogos: number; criticas: number; }
interface CategoriaStats { categoria: string; total: number; }
interface DenunciaReciente { id: string; tipo: string; estado: string; prioridad: number; fecha_creacion: string; categoria: string; gravedad_sugerida: string; }
interface Props { stats: { totales: StatsTotales; porCategoria: CategoriaStats[]; recientes: DenunciaReciente[] }; }

const PRIORIDAD_LABEL: Record<number, string> = { 1: "Crítica", 2: "Alta", 3: "Media", 4: "Baja", 5: "Desahogo" };
const PCOLOR: Record<number, string> = { 1: "badge-critica", 2: "badge-alta", 3: "badge-media", 4: "badge-baja", 5: "badge-desahogo" };
const ECOLOR: Record<string, string> = { nueva: "badge-nueva", en_revision: "badge-en_revision", en_intervencion: "badge-en_intervencion", cerrada: "badge-cerrada", descartada: "badge-descartada" };

export default function DashboardHome({ stats }: Props) {
  const router = useRouter();
  const { totales, porCategoria, recientes } = stats;

  const kpis = [
    { label: "Total denuncias", value: totales.total, color: "#0B1F3A", pct: 100 },
    { label: "Nuevas",          value: totales.nuevas, color: "#D92D20", pct: totales.total ? Math.round(totales.nuevas/totales.total*100) : 0 },
    { label: "En revisión",     value: totales.en_revision, color: "#F59E0B", pct: totales.total ? Math.round(totales.en_revision/totales.total*100) : 0 },
    { label: "Intervención",    value: totales.en_intervencion, color: "#3B82F6", pct: totales.total ? Math.round(totales.en_intervencion/totales.total*100) : 0 },
    { label: "Cerradas",        value: totales.cerradas, color: "#10B981", pct: totales.total ? Math.round(totales.cerradas/totales.total*100) : 0 },
    { label: "Críticas",        value: totales.criticas, color: "#D92D20", pct: totales.total ? Math.round(totales.criticas/totales.total*100) : 0 },
  ];

  return (
    <div>
      <div className="vs-page-header">
        <h1 className="vs-page-title">Panel de convivencia</h1>
        <p className="vs-page-sub">Resumen general de denuncias e incidentes escolares</p>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16, marginBottom: 28 }}>
        {kpis.map((k) => (
          <div key={k.label} className="vs-card vs-kpi">
            <p className="vs-kpi-value" style={{ color: k.color }}>{k.value}</p>
            <p className="vs-kpi-label">{k.label}</p>
            <div className="vs-kpi-bar">
              <div className="vs-kpi-bar-fill" style={{ width: `${k.pct}%`, background: k.color, opacity: 0.7 }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>
        {/* Denuncias recientes */}
        <div className="vs-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <p style={{ fontWeight: 600, fontSize: 14 }}>Denuncias recientes</p>
            <button onClick={() => router.push("/dashboard/denuncias")}
              style={{ fontSize: 12, color: "#0B1F3A", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>
              Ver todas →
            </button>
          </div>
          {recientes.length === 0 ? (
            <p style={{ fontSize: 13, color: "var(--text-3)", textAlign: "center", padding: "32px 0" }}>Sin denuncias aún</p>
          ) : (
            <table className="vs-table">
              <thead>
                <tr>
                  <th>Categoría</th><th>Prioridad</th><th>Estado</th><th>Tipo</th><th>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {recientes.map((d) => (
                  <tr key={d.id} onClick={() => router.push(`/dashboard/denuncias/${d.id}`)}>
                    <td style={{ fontWeight: 500 }}>{d.categoria}</td>
                    <td><span className={`badge ${PCOLOR[d.prioridad] ?? ""}`}>{PRIORIDAD_LABEL[d.prioridad]}</span></td>
                    <td><span className={`badge ${ECOLOR[d.estado] ?? ""}`}>{d.estado.replace("_", " ")}</span></td>
                    <td><span className={`badge ${d.tipo === "formal" ? "badge-formal" : "badge-desahogo-tipo"}`}>{d.tipo}</span></td>
                    <td style={{ color: "var(--text-3)", fontSize: 12 }}>
                      {new Date(d.fecha_creacion).toLocaleDateString("es-EC", { day: "numeric", month: "short" })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Por categoría */}
        <div className="vs-card">
          <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Por categoría</p>
          {porCategoria.length === 0 ? (
            <p style={{ fontSize: 13, color: "var(--text-3)", textAlign: "center", padding: "32px 0" }}>Sin datos aún</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {porCategoria.map((c) => {
                const max = Number(porCategoria[0]?.total ?? 1);
                const pct = Math.round((Number(c.total) / max) * 100);
                return (
                  <div key={c.categoria}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 5 }}>
                      <span style={{ color: "var(--text-2)", fontWeight: 500 }}>{c.categoria}</span>
                      <span style={{ color: "var(--text-3)", fontWeight: 600 }}>{c.total}</span>
                    </div>
                    <div style={{ height: 6, background: "var(--bg)", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: "#0B1F3A", borderRadius: 3, opacity: 0.7, transition: "width 0.5s ease" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Accesos rápidos */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 20 }}>
        {[
          { label: "Nueva denuncia llegó", sub: "Revisar bandeja", href: "/dashboard/denuncias", color: "#D92D20", icon: "📋" },
          { label: "Gestionar implicados", sub: "Ver perfiles de riesgo", href: "/dashboard/implicados", color: "#0B1F3A", icon: "👤" },
          { label: "Acciones correctivas", sub: "Registrar intervención", href: "/dashboard/acciones", color: "#F5A623", icon: "✅" },
          { label: "Análisis con IA", sub: "Gemini Flash", href: "/dashboard/ia", color: "#10B981", icon: "🤖" },
        ].map((m) => (
          <button key={m.href} onClick={() => router.push(m.href)}
            className="vs-card"
            style={{ textAlign: "left", cursor: "pointer", border: "1px solid var(--border)", background: "var(--surface)", width: "100%" }}>
            <span style={{ fontSize: 24 }}>{m.icon}</span>
            <p style={{ fontWeight: 600, fontSize: 13, marginTop: 10, color: "var(--text)" }}>{m.label}</p>
            <p style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>{m.sub}</p>
            <div style={{ height: 3, background: m.color, borderRadius: 2, marginTop: 12, opacity: 0.8 }} />
          </button>
        ))}
      </div>
    </div>
  );
}