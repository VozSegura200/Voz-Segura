// src/app/api/denuncias/[id]/route.ts
import { NextResponse } from "next/server";
import { obtenerSesion } from "@/lib/auth";
import { getDenunciaById, cambiarEstadoDenuncia, agregarNota } from "@/services/denuncias.service";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const sesion = await obtenerSesion();
  if (!sesion) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  const institucionId = sesion.institucion_id ?? "00000000-0000-0000-0000-000000000001";
  const denuncia = await getDenunciaById(id, institucionId);

  if (!denuncia) return NextResponse.json({ error: "No encontrada" }, { status: 404 });
  return NextResponse.json(denuncia);
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const sesion = await obtenerSesion();
  if (!sesion) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  const body = await request.json();

  if (body.accion === "cambiar_estado") {
    await cambiarEstadoDenuncia(id, body.estado, sesion.id, body.nota);
  } else if (body.accion === "agregar_nota") {
    await agregarNota(id, sesion.id, body.nota);
  } else {
    return NextResponse.json({ error: "Acción no válida" }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}