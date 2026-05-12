// src/app/api/denuncias/route.ts
import { NextResponse } from "next/server";
import { obtenerSesion } from "@/lib/auth";
import { getDenuncias } from "@/services/denuncias.service";

export async function GET(request: Request) {
  const sesion = await obtenerSesion();
  if (!sesion) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const filtros = {
    estado: searchParams.get("estado") ?? undefined,
    tipo:   searchParams.get("tipo")   ?? undefined,
  };

  const institucionId = sesion.institucion_id ?? "00000000-0000-0000-0000-000000000001";
  const denuncias = await getDenuncias(institucionId, filtros);
  return NextResponse.json(denuncias);
}