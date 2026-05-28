"use client";

import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

interface Resultado {
  resumen: string;
  gravedad: string;
  recomendaciones: string[];
  tipo_sugerido: string;
  alertas: string[];
}

function IAContent() {
  const searchParams = useSearchParams();
  const denunciaParam = searchParams.get("denuncia") ?? "";
  const [texto, setTexto] = useState("");
  const [denunciaId, setDenunciaId] = useState(denunciaParam);
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!denunciaParam) return;
    fetch(`/api/denuncias/${denunciaParam}`)
      .then((r) => r.json())
      .then((d: { descripcion_hechos?: string }) => setTexto(d.descripcion_hechos ?? ""))
      .catch(() => {});
  }, [denunciaParam]);

  async function analizar() {
    if (!texto.trim()) {
      setError("Escribe o carga una descripcion para analizar");
      return;
    }

    setLoading(true);
    setError("");
    setResultado(null);

    try {
      const res = await fetch("/api/ia/analizar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto, denuncia_id: denunciaId || undefined }),
      });
      const data = (await res.json()) as Resultado | { error: string };
      if (!res.ok) throw new Error("error" in data ? data.error : "Error del servidor");
      setResultado(data as Resultado);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error inesperado");
    } finally {
      setLoading(false);
    }
  }

  const GRAVEDAD_COLOR: Record<string, string> = {
    baja: "#15803D",
    media: "#B45309",
    alta: "#C2410C",
    critica: "#991B1B",
  };

  return (
    <div>
      <div className="vs-page-header">
        <h1 className="vs-page-title">Analisis con Inteligencia Artificial</h1>
        <p className="vs-page-sub">Powered by Google Gemini Flash - Asistente de clasificacion y recomendacion</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="vs-card">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <Image src="/bot.png" alt="IA" width={20} height={20} style={{ objectFit: "contain" }} />
              <p style={{ fontWeight: 600, fontSize: 14 }}>Descripcion a analizar</p>
            </div>
            <p style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 14 }}>Carga una denuncia por ID o escribe texto libre para analizar.</p>
            <div style={{ marginBottom: 12 }}>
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
                ID de denuncia (opcional)
              </label>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  value={denunciaId}
                  onChange={(e) => setDenunciaId(e.target.value)}
                  placeholder="UUID de la denuncia..."
                  className="vs-input"
                  style={{ flex: 1 }}
                />
                <button
                  onClick={() => {
                    if (!denunciaId.trim()) return;
                    fetch(`/api/denuncias/${denunciaId}`)
                      .then((r) => r.json())
                      .then((d: { descripcion_hechos?: string }) => setTexto(d.descripcion_hechos ?? ""))
                      .catch(() => setError("Denuncia no encontrada"));
                  }}
                  className="btn-secondary"
                >
                  Cargar
                </button>
              </div>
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
                Texto a analizar
              </label>
              <textarea
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                rows={8}
                placeholder="Describe la situacion o carga una denuncia..."
                className="vs-textarea"
                style={{ width: "100%", resize: "none" }}
              />
            </div>
            {error && <p style={{ fontSize: 13, color: "var(--danger)", marginTop: 8 }}>{error}</p>}
            <button onClick={analizar} disabled={loading || !texto.trim()} className="btn-gold" style={{ width: "100%", marginTop: 14 }}>
              {loading ? "Analizando con Gemini..." : "Analizar con IA"}
            </button>
          </div>
        </div>
        <div>
          {loading && (
            <div className="vs-card" style={{ textAlign: "center", padding: "60px 20px" }}>
              <p style={{ fontSize: 32, marginBottom: 12 }}>...</p>
              <p style={{ fontSize: 14, color: "var(--text-2)", fontWeight: 500 }}>Gemini esta analizando...</p>
            </div>
          )}
          {!loading && !resultado && (
            <div className="vs-card" style={{ textAlign: "center", padding: "60px 20px" }}>
              <div style={{ marginBottom: 12, display: "flex", justifyContent: "center" }}>
                <Image src="/lupa.png" alt="Sin analisis" width={40} height={40} style={{ objectFit: "contain" }} />
              </div>
              <p style={{ fontSize: 14, color: "var(--text-2)", fontWeight: 500 }}>Sin analisis actual</p>
            </div>
          )}
          {resultado && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="vs-card" style={{ borderLeft: `4px solid ${GRAVEDAD_COLOR[resultado.gravedad] ?? "#64748B"}` }}>
                <p
                  style={{
                    fontSize: 11,
                    color: "var(--text-3)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    marginBottom: 6,
                  }}
                >
                  Gravedad detectada
                </p>
                <p
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    color: GRAVEDAD_COLOR[resultado.gravedad] ?? "#64748B",
                    textTransform: "capitalize",
                  }}
                >
                  {resultado.gravedad}
                </p>
                <p style={{ fontSize: 12, color: "var(--text-2)", marginTop: 4 }}>
                  Tipo sugerido: <strong>{resultado.tipo_sugerido}</strong>
                </p>
              </div>
              <div className="vs-card">
                <p
                  style={{
                    fontSize: 11,
                    color: "var(--text-3)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    marginBottom: 8,
                  }}
                >
                  Resumen
                </p>
                <p style={{ fontSize: 13, color: "var(--text)", lineHeight: 1.7 }}>{resultado.resumen}</p>
              </div>
              {resultado.alertas.length > 0 && (
                <div className="vs-card" style={{ background: "var(--danger-10)", border: "1px solid #FECACA" }}>
                  <p
                    style={{
                      fontSize: 11,
                      color: "var(--danger)",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      marginBottom: 8,
                    }}
                  >
                    Alertas
                  </p>
                  <ul style={{ fontSize: 13, color: "var(--text)", lineHeight: 2, paddingLeft: 16 }}>
                    {resultado.alertas.map((a, i) => (
                      <li key={i}>{a}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="vs-card">
                <p
                  style={{
                    fontSize: 11,
                    color: "var(--text-3)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    marginBottom: 8,
                  }}
                >
                  Recomendaciones para el DECE
                </p>
                <ol style={{ fontSize: 13, color: "var(--text)", lineHeight: 2, paddingLeft: 16 }}>
                  {resultado.recomendaciones.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function IAPage() {
  return (
    <Suspense fallback={<p style={{ textAlign: "center", padding: "60px 0", color: "var(--text-3)" }}>Cargando...</p>}>
      <IAContent />
    </Suspense>
  );
}
