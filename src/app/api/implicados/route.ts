// src/app/api/implicados/route.ts
import { NextResponse } from "next/server";
import { obtenerSesion } from "@/lib/auth";
import { getSql } from "@/lib/db";

export async function GET() {
  const sesion = await obtenerSesion();
  if (!sesion) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const sql = getSql();
  const institucionId = sesion.institucion_id ?? "00000000-0000-0000-0000-000000000001";
  const rows = await sql`SELECT * FROM panel_implicados_dashboard WHERE institucion_id = ${institucionId}`;
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const sesion = await obtenerSesion();
  if (!sesion) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const sql = getSql();
  const body = await request.json();
  const institucionId = sesion.institucion_id ?? "00000000-0000-0000-0000-000000000001";
  const [row] = await sql`
    INSERT INTO estudiantes_implicados
      (institucion_id, nombres, apellidos, grado_actual, paralelo_actual, anio_lectivo, observaciones_perfil)
    VALUES
      (${institucionId}, ${body.nombres}, ${body.apellidos},
       ${body.grado_actual ?? null}, ${body.paralelo_actual ?? null},
       ${body.anio_lectivo ?? null}, ${body.observaciones_perfil ?? null})
    RETURNING id
  `;
  return NextResponse.json({ id: row.id });
}