"use client";
// src/components/ui/Sidebar.tsx
import { usePathname, useRouter } from "next/navigation";

interface NavItem {
  label: string; href: string; icon: string;
  badge?: number; roles?: string[];
}

const NAV: NavItem[] = [
  { label: "Inicio",       href: "/dashboard",             icon: "⊞" },
  { label: "Denuncias",    href: "/dashboard/denuncias",   icon: "📋" },
  { label: "Implicados",   href: "/dashboard/implicados",  icon: "👤" },
  { label: "Acciones",     href: "/dashboard/acciones",    icon: "✅" },
  { label: "Análisis IA",  href: "/dashboard/ia",          icon: "🤖" },
];

export default function Sidebar({ rol }: { rol: string }) {
  const pathname = usePathname();
  const router   = useRouter();

  return (
    <aside className="vs-sidebar">
      {/* Brand */}
      <div className="vs-brand">
        <div className="vs-brand-logos">
          <div className="vs-logo-badge" style={{ background: "#0B1F3A", border: "1.5px solid rgba(255,255,255,0.2)" }}>
            <span style={{ fontSize: 10 }}>PUCE</span>
          </div>
          <div className="vs-logo-badge" style={{ background: "#F5A623" }}>
            <span style={{ color: "#0B1F3A", fontSize: 10 }}>F&A</span>
          </div>
          <span className="vs-brand-name">VozSegura</span>
        </div>
        <p className="vs-brand-sub">Sistema de convivencia escolar</p>
      </div>

      {/* Nav */}
      <nav className="vs-nav">
        <div className="vs-nav-section">
          <p className="vs-nav-label">Principal</p>
          {NAV.map((item) => {
            const active = pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <button key={item.href} onClick={() => router.push(item.href)}
                className={`vs-nav-item ${active ? "active" : ""}`}>
                <span className="vs-nav-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge ? <span className="vs-nav-badge">{item.badge}</span> : null}
              </button>
            );
          })}
        </div>

        {(rol === "admin" || rol === "superadmin") && (
          <div className="vs-nav-section">
            <p className="vs-nav-label">Administración</p>
            <button onClick={() => router.push("/dashboard/usuarios")}
              className={`vs-nav-item ${pathname.startsWith("/dashboard/usuarios") ? "active" : ""}`}>
              <span className="vs-nav-icon">👥</span>
              <span>Usuarios</span>
            </button>
            <button onClick={() => router.push("/dashboard/instituciones")}
              className={`vs-nav-item ${pathname.startsWith("/dashboard/instituciones") ? "active" : ""}`}>
              <span className="vs-nav-icon">🏫</span>
              <span>Institución</span>
            </button>
          </div>
        )}
      </nav>

      {/* Footer */}
      <div style={{ padding: "12px 20px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <p style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", textAlign: "center" }}>
          VozSegura v2.0 · PUCE × Fe y Alegría
        </p>
      </div>
    </aside>
  );
}