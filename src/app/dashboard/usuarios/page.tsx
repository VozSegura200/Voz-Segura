"use client";
import { useEffect, useState } from "react";

interface Usuario {
  id: string; nombre_completo: string; email: string;
  rol: string; activo: boolean; ultimo_acceso: string;
}

const ROL_COLOR: Record<string, string> = {
  superadmin: "#991B1B", admin: "#1D4ED8", dece: "#15803D",
  orientador: "#B45309", lector: "#64748B",
};

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    fetch("/api/usuarios").then(r => r.json())
      .then(d => { setUsuarios(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="vs-page-header">
        <h1 className="vs-page-title">Usuarios del dashboard</h1>
        <p className="vs-page-sub">Personal autorizado para gestionar denuncias</p>
      </div>
      <div className="vs-card" style={{ padding: 0, overflow: "hidden" }}>
        {loading ? (
          <p style={{ textAlign: "center", padding: "48px 0", color: "var(--text-3)", fontSize: 13 }}>Cargando...</p>
        ) : (
          <table className="vs-table">
            <thead><tr><th>Nombre</th><th>Email</th><th>Rol</th><th>Estado</th><th>Último acceso</th></tr></thead>
            <tbody>
              {usuarios.map((u) => (
                <tr key={u.id}>
                  <td style={{ fontWeight: 600 }}>{u.nombre_completo}</td>
                  <td style={{ color: "var(--text-2)" }}>{u.email}</td>
                  <td>
                    <span className="badge" style={{ background: `${ROL_COLOR[u.rol]}18`, color: ROL_COLOR[u.rol] }}>
                      {u.rol}
                    </span>
                  </td>
                  <td>
                    <span className="badge" style={{ background: u.activo ? "#F0FDF4" : "#F8FAFC", color: u.activo ? "#15803D" : "#64748B" }}>
                      {u.activo ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                  <td style={{ color: "var(--text-3)", fontSize: 12 }}>
                    {u.ultimo_acceso ? new Date(u.ultimo_acceso).toLocaleDateString("es-EC", { day: "numeric", month: "short", year: "numeric" }) : "Nunca"}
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