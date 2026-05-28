"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Accion {
  id: string;
  nivel_accion: string;
  titulo: string;
  estado: string;
  estudiante_nombre: string;
  propuesta_por_nombre: string;
  fecha_propuesta: string;
  denuncia_id: string;
}

const NIVEL_LABEL: Record<string, string> = {
  conversacion: "Conversacion",
  acuerdo_reparatorio: "Acuerdo reparatorio",
  citacion_representante: "Citacion rep.",
  plan_intervencion: "Plan intervencion",
  suspension_actividades: "Suspension",
  proceso_ministerio: "Proceso Ministerio",
};

const NIVEL_COLOR: Record<string, string> = {
  conversacion: "#EFF6FF:#1D4ED8",
  acuerdo_reparatorio: "#F0FDF4:#15803D",
  citacion_representante: "#FFF8E1:#B45309",
  plan_intervencion: "#EFF6FF:#1D4ED8",
  suspension_actividades: "#FFF3E0:#C2410C",
  proceso_ministerio: "#FEF2F2:#991B1B",
};

const ESTADO_COLOR: Record<string, string> = {
  propuesta: "badge-en_revision",
  aprobada: "badge-formal",
  en_curso: "badge-en_intervencion",
  completada: "badge-cerrada",
  cancelada: "badge-descartada",
};

export default function AccionesPage() {
  const router = useRouter();
  const [acciones, setAcciones] = useState<Accion[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtro, setFiltro] = useState("");

  useEffect(() => {
    fetch("/api/acciones")
      .then((r) => r.json())
      .then((d) => {
        setAcciones(Array.isArray(d) ? d : []);
        setLoading(false);
      });
  }, []);

  const filtradas = acciones.filter((a) => !filtro || a.estado === filtro);

  return (
    <div>
      <div className="vs-page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 className="vs-page-title">Acciones correctivas</h1>
          <p className="vs-page-sub">Intervenciones registradas por el equipo DECE</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {[
          ["", "Todas"],
          ["propuesta", "Propuesta"],
          ["en_curso", "En curso"],
          ["completada", "Completada"],
          ["cancelada", "Cancelada"],
        ].map(([v, l]) => (
          <button
            key={v}
            onClick={() => setFiltro(v)}
            style={{
              padding: "6px 14px",
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              border: filtro === v ? "2px solid var(--navy)" : "1px solid var(--border)",
              background: filtro === v ? "var(--navy)" : "var(--surface)",
              color: filtro === v ? "#fff" : "var(--text-2)",
            }}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="vs-card" style={{ padding: 0, overflow: "hidden" }}>
        {loading ? (
          <p style={{ textAlign: "center", padding: "48px 0", color: "var(--text-3)", fontSize: 13 }}>Cargando...</p>
        ) : filtradas.length === 0 ? (
          <div style={{ textAlign: "center", padding: "64px 0" }}>
            <div style={{ marginBottom: 12, display: "flex", justifyContent: "center" }}>
              <Image src="/check.png" alt="Sin acciones" width={32} height={32} style={{ objectFit: "contain" }} />
            </div>
            <p style={{ fontSize: 14, color: "var(--text-3)", fontWeight: 500 }}>Sin acciones registradas aun</p>
            <p style={{ fontSize: 12, color: "var(--text-3)", marginTop: 4 }}>Crea un perfil de implicado y vincula una accion desde su detalle</p>
            <button onClick={() => router.push("/dashboard/implicados")} className="btn-primary" style={{ marginTop: 16 }}>
              Ir a implicados
            </button>
          </div>
        ) : (
          <table className="vs-table">
            <thead>
              <tr>
                <th>Nivel</th>
                <th>Titulo</th>
                <th>Estudiante</th>
                <th>Estado</th>
                <th>Propuesta por</th>
                <th>Fecha</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtradas.map((a) => {
                const [bg, col] = (NIVEL_COLOR[a.nivel_accion] ?? "#F1F5F9:#64748B").split(":");
                return (
                  <tr key={a.id}>
                    <td>
                      <span className="badge" style={{ background: bg, color: col }}>
                        {NIVEL_LABEL[a.nivel_accion] ?? a.nivel_accion}
                      </span>
                    </td>
                    <td style={{ fontWeight: 500 }}>{a.titulo}</td>
                    <td style={{ color: "var(--text-2)" }}>{a.estudiante_nombre}</td>
                    <td>
                      <span className={`badge ${ESTADO_COLOR[a.estado] ?? ""}`}>{a.estado.replace("_", " ")}</span>
                    </td>
                    <td style={{ color: "var(--text-3)", fontSize: 12 }}>{a.propuesta_por_nombre}</td>
                    <td style={{ color: "var(--text-3)", fontSize: 12 }}>
                      {new Date(a.fecha_propuesta).toLocaleDateString("es-EC", { day: "numeric", month: "short" })}
                    </td>
                    <td>
                      <button
                        onClick={() => router.push(`/dashboard/denuncias/${a.denuncia_id}`)}
                        style={{ fontSize: 12, color: "#0B1F3A", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}
                      >
                        Ver denuncia →
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
