"use client";
// src/app/dashboard/implicados/nuevo/page.tsx
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NuevoImplicadoPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    nombres: "", apellidos: "", grado_actual: "", paralelo_actual: "",
    anio_lectivo: "2024-2025", observaciones_perfil: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState("");

  function update(k: string, v: string) { setForm(f => ({ ...f, [k]: v })); }

  async function guardar() {
    if (!form.nombres.trim() || !form.apellidos.trim()) {
      setError("Nombres y apellidos son requeridos"); return;
    }
    setSaving(true);
    const res = await fetch("/api/implicados", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) { router.push("/dashboard/implicados"); }
    else { setError("Error al guardar. Verifica que no exista ya ese perfil."); setSaving(false); }
  }

  const campos = [
    { key: "nombres",        label: "Nombres *",     placeholder: "Ej: Carlos Andrés" },
    { key: "apellidos",      label: "Apellidos *",    placeholder: "Ej: Pérez Rodríguez" },
    { key: "grado_actual",   label: "Grado actual",   placeholder: "Ej: 10mo EGB" },
    { key: "paralelo_actual",label: "Paralelo",       placeholder: "Ej: B" },
    { key: "anio_lectivo",   label: "Año lectivo",    placeholder: "Ej: 2024-2025" },
  ];

  return (
    <div style={{ maxWidth: 600 }}>
      <div className="vs-page-header" style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={() => router.push("/dashboard/implicados")}
          style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8,
            padding: "7px 14px", fontSize: 13, cursor: "pointer", color: "var(--text-2)" }}>
          ← Volver
        </button>
        <div>
          <h1 className="vs-page-title">Nuevo perfil de implicado</h1>
          <p className="vs-page-sub">Solo el DECE puede crear y gestionar estos perfiles</p>
        </div>
      </div>

      <div className="vs-card" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {campos.map(({ key, label, placeholder }) => (
            <div key={key}>
              <label style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600,
                textTransform: "uppercase", letterSpacing: "0.5px", display: "block", marginBottom: 6 }}>
                {label}
              </label>
              <input value={form[key as keyof typeof form]}
                onChange={(e) => update(key, e.target.value)}
                placeholder={placeholder} className="vs-input" style={{ width: "100%" }} />
            </div>
          ))}
        </div>

        <div>
          <label style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600,
            textTransform: "uppercase", letterSpacing: "0.5px", display: "block", marginBottom: 6 }}>
            Observaciones del perfil
          </label>
          <textarea value={form.observaciones_perfil}
            onChange={(e) => update("observaciones_perfil", e.target.value)}
            rows={4} placeholder="Contexto adicional visible solo para el DECE..."
            className="vs-textarea" style={{ width: "100%", resize: "none" }} />
        </div>

        {error && <p style={{ fontSize: 13, color: "var(--danger)", fontWeight: 500 }}>{error}</p>}

        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <button onClick={() => router.push("/dashboard/implicados")} className="btn-secondary">Cancelar</button>
          <button onClick={guardar} disabled={saving} className="btn-primary">
            {saving ? "Guardando..." : "Crear perfil"}
          </button>
        </div>
      </div>
    </div>
  );
}