"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface SesionUsuario {
  nombre_completo: string;
  rol: string;
  institucion_nombre?: string;
  email: string;
}

const ROL_LABEL: Record<string, string> = {
  superadmin: "Super Admin",
  admin: "Administrador",
  dece: "DECE",
  orientador: "Orientador",
  lector: "Lector",
};

export default function Header({ sesion }: { sesion: SesionUsuario }) {
  const router = useRouter();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("vs-theme");
    if (saved === "dark") {
      setDark(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "");
    localStorage.setItem("vs-theme", next ? "dark" : "light");
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  return (
    <header className="vs-header">
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: 12, color: "var(--text-3)" }}>{sesion.institucion_nombre ?? "Panel general"}</p>
      </div>

      <button
        onClick={toggleTheme}
        title="Cambiar tema"
        style={{
          background: "var(--bg)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          width: 34,
          height: 34,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image src={dark ? "/dia.png" : "/noche.png"} alt={dark ? "Tema claro" : "Tema oscuro"} width={18} height={18} style={{ objectFit: "contain" }} />
      </button>

      <button
        title="Notificaciones"
        style={{
          background: "var(--bg)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          width: 34,
          height: 34,
          cursor: "pointer",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image src="/campana.png" alt="Notificaciones" width={18} height={18} style={{ objectFit: "contain" }} />
        <span
          style={{
            position: "absolute",
            top: 4,
            right: 4,
            width: 7,
            height: 7,
            background: "var(--danger)",
            borderRadius: "50%",
            border: "1.5px solid var(--surface)",
          }}
        />
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: 12, borderLeft: "1px solid var(--border)" }}>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: "var(--navy)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          {sesion.nombre_completo.charAt(0).toUpperCase()}
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", lineHeight: 1.2 }}>{sesion.nombre_completo}</p>
          <p style={{ fontSize: 11, color: "var(--text-3)" }}>{ROL_LABEL[sesion.rol] ?? sesion.rol}</p>
        </div>
        <button
          onClick={logout}
          style={{
            marginLeft: 4,
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--text-3)",
            fontSize: 13,
            padding: "4px 8px",
            borderRadius: 6,
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#D92D20")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-3)")}
        >
          Salir
        </button>
      </div>
    </header>
  );
}
