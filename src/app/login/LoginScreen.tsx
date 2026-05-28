"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error ?? "Error al iniciar sesion");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <main style={{ minHeight: "100vh", display: "flex", background: "#F4F7FA", fontFamily: "'DM Sans', sans-serif" }}>
      <div
        style={{
          width: 420,
          background: "#0B1F3A",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px 40px",
          flexShrink: 0,
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 48 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "rgba(255,255,255,0.1)",
                border: "1.5px solid rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image src="/30-logo-puce.jpg" alt="Logo PUCE" width={30} height={30} style={{ borderRadius: 6, objectFit: "cover" }} />
            </div>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "#F5A623",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#0B1F3A",
                overflow: "hidden",
              }}
            >
              <Image src="/feyalegria.png" alt="Fe y Alegria" width={30} height={30} style={{ objectFit: "contain" }} />
            </div>
            <div style={{ width: 1, height: 32, background: "rgba(255,255,255,0.15)" }} />
            <span style={{ color: "#fff", fontSize: 18, fontWeight: 700, letterSpacing: "-0.5px" }}>AnoniVoz</span>
          </div>
          <h1 style={{ color: "#fff", fontSize: 28, fontWeight: 700, lineHeight: 1.3, letterSpacing: "-0.5px", marginBottom: 16 }}>
            Sistema de convivencia
            <br />
            escolar segura
          </h1>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, lineHeight: 1.7 }}>
            Plataforma institucional para la gestion y seguimiento de reportes de acoso escolar en las instituciones Fe y Alegria Ecuador.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { label: "Instituciones activas", value: "Fe y Alegria" },
            { label: "Reportes anonimos", value: "Protegidos" },
            { label: "Tiempo de respuesta", value: "< 24 horas" },
            { label: "Datos de victimas", value: "Nunca expuestos" },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 10,
                padding: "14px 16px",
              }}
            >
              <p style={{ color: "#F5A623", fontSize: 13, fontWeight: 700 }}>{s.value}</p>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, marginTop: 2 }}>{s.label}</p>
            </div>
          ))}
        </div>
        <p style={{ color: "rgba(255,255,255,0.25)", fontSize: 11 }}>PUCE x Fe y Alegria Ecuador · AnoniVoz v2.0</p>
      </div>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 40 }}>
        <div style={{ width: "100%", maxWidth: 380 }}>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0B1F3A", marginBottom: 6, letterSpacing: "-0.3px" }}>
            Iniciar sesion
          </h2>
          <p style={{ fontSize: 13, color: "#64748B", marginBottom: 32 }}>Acceso restringido al personal autorizado</p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {[
              { label: "Correo electronico", type: "email", val: email, set: setEmail, ph: "orientador@colegio.edu.ec" },
              { label: "Contrasena", type: "password", val: password, set: setPassword, ph: "********" },
            ].map(({ label, type, val, set, ph }) => (
              <div key={label}>
                <label
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#0B1F3A",
                    display: "block",
                    marginBottom: 6,
                    letterSpacing: "0.2px",
                  }}
                >
                  {label}
                </label>
                <input
                  type={type}
                  value={val}
                  onChange={(e) => set(e.target.value)}
                  required
                  placeholder={ph}
                  style={{
                    width: "100%",
                    border: "1.5px solid #E2E8F0",
                    borderRadius: 10,
                    padding: "11px 14px",
                    fontSize: 14,
                    fontFamily: "'DM Sans', sans-serif",
                    outline: "none",
                    color: "#0B1F3A",
                    background: "#fff",
                  }}
                />
              </div>
            ))}

            {error ? (
              <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 10, padding: "10px 14px" }}>
                <p style={{ fontSize: 13, color: "#D92D20", fontWeight: 500 }}>{error}</p>
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              style={{
                background: "#0B1F3A",
                color: "#fff",
                border: "none",
                borderRadius: 10,
                padding: "13px",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                opacity: loading ? 0.6 : 1,
                marginTop: 4,
              }}
            >
              {loading ? "Verificando..." : "Ingresar al sistema"}
            </button>
          </form>

          <div style={{ marginTop: 32, padding: "16px", background: "#F8FAFC", borderRadius: 10, border: "1px solid #E2E8F0" }}>
            <p
              style={{
                fontSize: 11,
                color: "#94A3B8",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.5px",
                marginBottom: 8,
              }}
            >
              Credenciales de prueba
            </p>
            <p style={{ fontSize: 12, color: "#64748B" }}>
              <strong>Admin:</strong> admin@vozsegura.edu.ec
              <br />
              <strong>DECE:</strong> dece@feya01.edu.ec
              <br />
              <strong>Contrasena:</strong> VozSegura2024!
            </p>
          </div>
          <p style={{ fontSize: 11, color: "#CBD5E1", textAlign: "center", marginTop: 24 }}>Sistema confidencial · Acceso regulado por PUCE</p>
        </div>
      </div>
    </main>
  );
}
