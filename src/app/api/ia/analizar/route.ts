// src/app/api/ia/analizar/route.ts
import { NextResponse } from "next/server";
import { obtenerSesion } from "@/lib/auth";

export async function POST(request: Request) {
  const sesion = await obtenerSesion();
  if (!sesion) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const body = await request.json() as { texto?: string };
  if (!body.texto?.trim()) return NextResponse.json({ error: "Texto requerido" }, { status: 400 });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "GEMINI_API_KEY no configurada" }, { status: 500 });

  const texto = body.texto.slice(0, 2000);

  const prompt = `Eres un asistente especializado en convivencia escolar y protección de la infancia en Ecuador.
Analiza el siguiente reporte y responde ÚNICAMENTE con un objeto JSON con esta estructura exacta:
{
  "resumen": "resumen breve en 2-3 oraciones",
  "gravedad": "baja|media|alta|critica",
  "tipo_sugerido": "Agresión física|Acoso verbal|Ciberacoso|Exclusión social|Acoso sexual|Amenaza|Discriminación|Otro",
  "alertas": ["alerta si aplica"],
  "recomendaciones": ["acción 1", "acción 2", "acción 3"]
}

Criterios de gravedad:
- baja: situación puntual, sin violencia, sin patrón
- media: recurrente o con impacto emocional significativo
- alta: violencia física, amenazas, ciberacoso grave
- critica: acoso sexual, peligro inmediato

Reporte: "${texto}"`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 1000,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Gemini error:", err);
      return NextResponse.json({ error: "Error al conectar con Gemini" }, { status: 502 });
    }

    const data = await res.json() as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>
    };
    const raw = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

    if (!raw) return NextResponse.json({ error: "Gemini devolvió respuesta vacía" }, { status: 502 });

    const parsed = JSON.parse(raw);
    return NextResponse.json(parsed);

  } catch (e) {
    console.error("IA error:", e);
    return NextResponse.json({ error: "No se pudo procesar la respuesta" }, { status: 500 });
  }
}