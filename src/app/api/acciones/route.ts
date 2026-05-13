// src/app/api/acciones/route.ts
import { NextResponse } from "next/server";
import { obtenerSesion } from "@/lib/auth";
import { getSql } from "@/lib/db";

export async function GET() {
  const sesion = await obtenerSesion();
  if (!sesion) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const sql = getSql();
  const institucionId = sesion.institucion_id ?? "00000000-0000-0000-0000-000000000001";
  const rows = await sql`
    SELECT a.*, e.nombres || ' ' || e.apellidos AS estudiante_nombre, u.nombre_completo AS propuesta_por_nombre
    FROM acciones_correctivas a
    JOIN estudiantes_implicados e ON a.estudiante_id = e.id
    JOIN usuarios_dashboard u ON a.propuesta_por = u.id
    WHERE a.institucion_id = ${institucionId}
    ORDER BY a.fecha_propuesta DESC
    LIMIT 100
  `;
  return NextResponse.json(rows);
}

export async function POST(request: Request) {
  const sesion = await obtenerSesion();
  if (!sesion) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const sql = getSql();
  const body = await request.json();
  const institucionId = sesion.institucion_id ?? "00000000-0000-0000-0000-000000000001";
  const [row] = await sql`
    INSERT INTO acciones_correctivas
      (estudiante_id, denuncia_id, institucion_id, nivel_accion, titulo, descripcion_accion, propuesta_por, estado)
    VALUES
      (${body.estudiante_id}, ${body.denuncia_id}, ${institucionId},
       ${body.nivel_accion}, ${body.titulo}, ${body.descripcion_accion}, ${sesion.id}, 'propuesta')
    RETURNING id
  `;
  return NextResponse.json({ id: row.id });
}