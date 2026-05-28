"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
  roles?: string[];
}

const NAV: NavItem[] = [
  { label: "Inicio", href: "/dashboard", icon: "/home.png" },
  { label: "Denuncias", href: "/dashboard/denuncias", icon: "/denuncia.png" },
  { label: "Implicados", href: "/dashboard/implicados", icon: "/implicado.png" },
  { label: "Acciones", href: "/dashboard/acciones", icon: "/accion.png" },
  { label: "Analisis IA", href: "/dashboard/ia", icon: "/bot.png" },
];

export default function Sidebar({ rol }: { rol: string }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <aside className="vs-sidebar">
      <div className="vs-brand">
        <div className="vs-brand-logos">
          <div className="vs-logo-badge" style={{ background: "#0B1F3A", border: "1.5px solid rgba(255,255,255,0.2)" }}>
            <Image src="/30-logo-puce.jpg" alt="Logo PUCE" width={24} height={24} style={{ borderRadius: 6, objectFit: "cover" }} />
          </div>
          <div className="vs-logo-badge" style={{ background: "#F5A623" }}>
            <Image src="/feyalegria.png" alt="Fe y Alegria" width={24} height={24} style={{ objectFit: "contain" }} />
          </div>
          <span className="vs-brand-name">AnoniVoz</span>
        </div>
        <p className="vs-brand-sub">Sistema de convivencia escolar</p>
      </div>

      <nav className="vs-nav">
        <div className="vs-nav-section">
          <p className="vs-nav-label">Principal</p>
          {NAV.map((item) => {
            const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <button key={item.href} onClick={() => router.push(item.href)} className={`vs-nav-item ${active ? "active" : ""}`}>
                <span className="vs-nav-icon">
                  <Image src={item.icon} alt={item.label} width={18} height={18} style={{ objectFit: "contain" }} />
                </span>
                <span>{item.label}</span>
                {item.badge ? <span className="vs-nav-badge">{item.badge}</span> : null}
              </button>
            );
          })}
        </div>

        {(rol === "admin" || rol === "superadmin") && (
          <div className="vs-nav-section">
            <p className="vs-nav-label">Administracion</p>
            <button
              onClick={() => router.push("/dashboard/usuarios")}
              className={`vs-nav-item ${pathname.startsWith("/dashboard/usuarios") ? "active" : ""}`}
            >
              <span className="vs-nav-icon">
                <Image src="/usuarios.png" alt="Usuarios" width={18} height={18} style={{ objectFit: "contain" }} />
              </span>
              <span>Usuarios</span>
            </button>
            <button
              onClick={() => router.push("/dashboard/instituciones")}
              className={`vs-nav-item ${pathname.startsWith("/dashboard/instituciones") ? "active" : ""}`}
            >
              <span className="vs-nav-icon">
                <Image src="/institucion.png" alt="Institucion" width={18} height={18} style={{ objectFit: "contain" }} />
              </span>
              <span>Institucion</span>
            </button>
          </div>
        )}
      </nav>

      <div style={{ padding: "12px 20px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <p style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", textAlign: "center" }}>AnoniVoz v3.0 · PUCE x Fe y Alegria</p>
      </div>
    </aside>
  );
}
