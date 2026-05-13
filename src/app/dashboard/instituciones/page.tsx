"use client";
import { useEffect, useState } from "react";

interface Institucion {
  id: string; nombre: string; ciudad: string; codigo_bot: string;
  activa: boolean; fecha_ingreso: string; contacto_nombre: string;
}

export default function InstitucionesPage() {
  const [instituciones, setInstituciones] = useState<Institucion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/instituciones").then(r => r.json())
      .then(d => { setInstituciones(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="vs-page-header">
        <h1 className="vs-page-title">Instituciones</h1>
        <p className="vs-page-sub">Colegios y escuelas suscritas a VozSegura</p>
      </div>
      <div className="vs-card" style={{ padding: 0, overflow: "hidden" }}>
        {loading ? (
          <p style={{ textAlign: "center", padding: "48px 0", color: "var(--text-3)", fontSize: 13 }}>Cargando...</p>
        ) : (
          <table className="vs-table">
            <thead><tr><th>Institución</th><th>Ciudad</th><th>Código bot</th><th>Contacto</th><th>Estado</th><th>Desde</th></tr></thead>
            <tbody>
              {instituciones.map((i) => (
                <tr key={i.id}>
                  <td style={{ fontWeight: 600 }}>{i.nombre}</td>
                  <td style={{ color: "var(--text-2)" }}>{i.ciudad}</td>
                  <td><code style={{ fontSize: 12, background: "var(--bg)", padding: "2px 8px", borderRadius: 4 }}>{i.codigo_bot}</code></td>
                  <td style={{ color: "var(--text-2)" }}>{i.contacto_nombre ?? "—"}</td>
                  <td>
                    <span className="badge" style={{ background: i.activa ? "#F0FDF4" : "#F8FAFC", color: i.activa ? "#15803D" : "#64748B" }}>
                      {i.activa ? "Activa" : "Inactiva"}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-3)", fontSize: 12 }}>
                    {new Date(i.fecha_ingreso).toLocaleDateString("es-EC", { day: "numeric", month: "short", year: "numeric" })}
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