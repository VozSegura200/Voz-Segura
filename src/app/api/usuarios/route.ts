// src/app/api/usuarios/route.ts
import { NextResponse } from "next/server";
import { obtenerSesion } from "@/lib/auth";
import { getSql } from "@/lib/db";

export async function GET() {
  const sesion = await obtenerSesion();
  if (!sesion) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  if (!["admin", "superadmin"].includes(sesion.rol)) {
    return NextResponse.json({ error: "Sin permisos" }, { status: 403 });
  }
  const sql = getSql();
  const institucionId = sesion.institucion_id ?? "00000000-0000-0000-0000-000000000001";
  const rows = await sql`
    SELECT id, nombre_completo, email, rol, activo, ultimo_acceso::text
    FROM   usuarios_dashboard
    WHERE  institucion_id = ${institucionId}
    ORDER  BY nombre_completo
  `;
  return NextResponse.json(rows);
}