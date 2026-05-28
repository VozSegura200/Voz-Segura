import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  return NextResponse.json({
    ok: true,
    pendiente: true,
    mensaje: "Webhook de Telegram pendiente de implementacion.",
    recibido: body,    
    nota: "Aqui se conectara en el futuro la logica que transformara mensajes del bot en denuncias para AnoniVoz.",
  });
}
