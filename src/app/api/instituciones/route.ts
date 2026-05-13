// src/app/api/instituciones/route.ts
import { NextResponse } from "next/server";
import { obtenerSesion } from "@/lib/auth";
import { getSql } from "@/lib/db";

export async function GET() {
  const sesion = await obtenerSesion();
  if (!sesion) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const sql = getSql();

  // superadmin ve todas; el resto solo la suya
  const rows = sesion.rol === "superadmin"
    ? await sql`SELECT id, nombre, ciudad, codigo_bot, activa, fecha_ingreso::text, contacto_nombre FROM instituciones ORDER BY nombre`
    : await sql`SELECT id, nombre, ciudad, codigo_bot, activa, fecha_ingreso::text, contacto_nombre FROM instituciones WHERE id = ${sesion.institucion_id ?? "00000000-0000-0000-0000-000000000001"}`;

  return NextResponse.json(rows);
}