"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

const ESTADOS = [
  { value: "nueva", label: "Nueva" },
  { value: "en_revision", label: "En revision" },
  { value: "en_intervencion", label: "En intervencion" },
  { value: "cerrada", label: "Cerrada" },
  { value: "descartada", label: "Descartada" },
];

const PLABEL: Record<number, string> = { 1: "Critica", 2: "Alta", 3: "Media", 4: "Baja", 5: "Desahogo" };
const PCOLOR: Record<number, string> = { 1: "badge-critica", 2: "badge-alta", 3: "badge-media", 4: "badge-baja", 5: "badge-desahogo" };
const ECOLOR: Record<string, string> = {
  nueva: "badge-nueva",
  en_revision: "badge-en_revision",
  en_intervencion: "badge-en_intervencion",
  cerrada: "badge-cerrada",
  descartada: "badge-descartada",
};

interface HistorialItem {
  id: string;
  accion: string;
  nota_interna: string;
  estado_nuevo: string;
  usuario_nombre: string;
  fecha_registro: string;
}

interface Denuncia {
  id: string;
  tipo: string;
  estado: string;
  prioridad: number;
  score_confiabilidad: number;
  solicita_seguimiento: boolean;
  categoria: string;
  gravedad_sugerida: string;
  grado_implicado: string;
  paralelo_implicado: string;
  lugar_incidente: string;
  recurrencia: string;
  descripcion_hechos: string;
  fecha_creacion: string;
  historial: HistorialItem[];
}

export default function DetalleDenuncia() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [d, setD] = useState<Denuncia | null>(null);
  const [nota, setNota] = useState("");
  const [estado, setEstado] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  async function cargar() {
    const res = await fetch(`/api/denuncias/${id}`);
    const data = (await res.json()) as Denuncia;
    setD(data);
    setEstado(data.estado);
  }

  useEffect(() => {
    cargar();
  }, [id]);

  async function patch(accion: string, extra: Record<string, string> = {}) {
    setSaving(true);
    await fetch(`/api/denuncias/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ accion, nota, ...extra }),
    });
    setNota("");
    await cargar();
    setSaving(false);
    setMsg(accion === "cambiar_estado" ? "Estado actualizado" : "Nota guardada");
    setTimeout(() => setMsg(""), 3000);
  }

  if (!d) return <p style={{ textAlign: "center", padding: "60px 0", color: "var(--text-3)" }}>Cargando...</p>;

  return (
    <div>
      <div className="vs-page-header" style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button
          onClick={() => router.push("/dashboard/denuncias")}
          style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8, padding: "7px 14px", fontSize: 13, cursor: "pointer", color: "var(--text-2)" }}
        >
          ← Volver
        </button>
        <div>
          <h1 className="vs-page-title">Detalle de denuncia</h1>
          <p className="vs-page-sub">ID: #{d.id.slice(-8).toUpperCase()}</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="vs-card">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
              <span className={`badge ${PCOLOR[d.prioridad] ?? ""}`}>{PLABEL[d.prioridad]}</span>
              <span className={`badge ${ECOLOR[d.estado] ?? ""}`}>{d.estado.replace("_", " ")}</span>
              <span className={`badge ${d.tipo === "formal" ? "badge-formal" : "badge-desahogo-tipo"}`}>{d.tipo}</span>
              {d.solicita_seguimiento && <span className="badge" style={{ background: "#F0FDF4", color: "#15803D" }}>Con seguimiento</span>}
              <span className="badge" style={{ background: "var(--bg)", color: "var(--text-3)", marginLeft: "auto" }}>
                Confiabilidad: {d.score_confiabilidad}/100
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
              {[
                ["Categoria", d.categoria],
                ["Gravedad sugerida", d.gravedad_sugerida],
                ["Grado del incidente", `${d.grado_implicado ?? "No especificado"} ${d.paralelo_implicado ?? ""}`],
                ["Lugar", d.lugar_incidente ?? "No especificado"],
                ["Frecuencia", d.recurrencia ?? "No especificado"],
                ["Fecha", new Date(d.fecha_creacion).toLocaleDateString("es-EC", { day: "numeric", month: "long", year: "numeric" })],
              ].map(([label, value]) => (
                <div key={label}>
                  <p style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 4 }}>{label}</p>
                  <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{value}</p>
                </div>
              ))}
            </div>

            <div>
              <p style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 8 }}>Descripcion</p>
              <p style={{ fontSize: 14, color: "var(--text)", lineHeight: 1.7, background: "var(--bg)", borderRadius: 8, padding: "14px 16px" }}>{d.descripcion_hechos}</p>
            </div>
          </div>

          <div className="vs-card">
            <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Historial de seguimiento</p>
            {d.historial.length === 0 ? (
              <p style={{ fontSize: 13, color: "var(--text-3)" }}>Sin actividad registrada</p>
            ) : (
              <div className="vs-timeline">
                {d.historial.map((h, i) => (
                  <div key={h.id} className="vs-timeline-item">
                    <div className={`vs-timeline-dot ${i === 0 ? "active" : ""}`} />
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>
                        {h.usuario_nombre ?? "Sistema"}
                        <span style={{ fontWeight: 400, color: "var(--text-2)" }}>
                          {" - "}
                          {h.accion === "cambio_estado" ? `cambio estado a "${h.estado_nuevo?.replace("_", " ")}"` : "agrego nota"}
                        </span>
                      </p>
                      {h.nota_interna && <p style={{ fontSize: 13, color: "var(--text-2)", marginTop: 4, fontStyle: "italic" }}>{h.nota_interna}</p>}
                      <p style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4 }}>{new Date(h.fecha_registro).toLocaleString("es-EC")}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="vs-card">
            <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Gestionar caso</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div>
                <label
                  style={{
                    fontSize: 11,
                    color: "var(--text-3)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    display: "block",
                    marginBottom: 6,
                  }}
                >
                  Estado
                </label>
                <select value={estado} onChange={(e) => setEstado(e.target.value)} className="vs-select" style={{ width: "100%" }}>
                  {ESTADOS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  style={{
                    fontSize: 11,
                    color: "var(--text-3)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    display: "block",
                    marginBottom: 6,
                  }}
                >
                  Nota interna
                </label>
                <textarea
                  value={nota}
                  onChange={(e) => setNota(e.target.value)}
                  rows={4}
                  placeholder="Escribe una nota sobre este caso..."
                  className="vs-textarea"
                  style={{ width: "100%", resize: "none" }}
                />
              </div>
              {msg && <p style={{ fontSize: 13, color: "#15803D", fontWeight: 500 }}>{msg}</p>}
              <button onClick={() => patch("cambiar_estado", { estado })} disabled={saving || estado === d.estado} className="btn-primary" style={{ width: "100%" }}>
                Cambiar estado
              </button>
              <button onClick={() => patch("agregar_nota")} disabled={saving || !nota.trim()} className="btn-secondary" style={{ width: "100%" }}>
                Solo guardar nota
              </button>
            </div>
          </div>

          <button
            onClick={() => router.push(`/dashboard/ia?denuncia=${d.id}`)}
            className="vs-card"
            style={{ textAlign: "left", cursor: "pointer", border: "1px solid var(--gold)", width: "100%", background: "var(--gold-10)" }}
          >
            <Image src="/bot.png" alt="Analizar con IA" width={22} height={22} style={{ objectFit: "contain" }} />
            <p style={{ fontWeight: 600, fontSize: 13, marginTop: 8, color: "var(--navy)" }}>Analizar con IA</p>
            <p style={{ fontSize: 11, color: "var(--text-2)", marginTop: 2 }}>Obtener resumen y recomendaciones con Gemini</p>
          </button>
        </div>
      </div>
    </div>
  );
}
