// src/app/api/ia/analizar/route.ts
import { NextResponse } from "next/server";
import { obtenerSesion } from "@/lib/auth";

export async function POST(request: Request) {
  const sesion = await obtenerSesion();
  if (!sesion) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { texto } = await request.json();
  if (!texto?.trim()) return NextResponse.json({ error: "Texto requerido" }, { status: 400 });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "GEMINI_API_KEY no configurada" }, { status: 500 });

  const prompt = `Eres un asistente especializado en convivencia escolar y protección de la infancia en Ecuador.
Analiza el siguiente reporte de una situación escolar y responde ÚNICAMENTE con un JSON válido, sin texto adicional, con esta estructura exacta:
{
  "resumen": "resumen breve en 2-3 oraciones del caso",
  "gravedad": "baja|media|alta|critica",
  "tipo_sugerido": "Agresión física|Acoso verbal|Ciberacoso|Exclusión social|Acoso sexual|Amenaza|Discriminación|Otro",
  "alertas": ["alerta 1 si aplica", "alerta 2 si aplica"],
  "recomendaciones": ["acción concreta 1", "acción concreta 2", "acción concreta 3"]
}

Criterios de gravedad:
- baja: situación puntual, sin violencia física, sin patrón recurrente
- media: situación recurrente o con impacto emocional significativo  
- alta: violencia física, amenazas, ciberacoso grave, patrón sistemático
- critica: acoso sexual, amenaza grave, situación de peligro inmediato

Reporte a analizar:
"${texto.slice(0, 2000)}"`;

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${'AIzaSyDg_dGMldkoIIegEfm9NFhQIzrbJNGT-y0'}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 1000 },
        }),
      }
    );

    if (!res.ok) {
      const err = await res.text();
      console.error("Gemini error:", err);
      return NextResponse.json({ error: "Error al conectar con Gemini" }, { status: 502 });
    }

    const data = await res.json();
    const raw  = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";

    // Extraer JSON limpiando posibles backticks
    const clean = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    return NextResponse.json(parsed);
  } catch (e) {
    console.error("IA parse error:", e);
    return NextResponse.json({ error: "No se pudo parsear la respuesta de Gemini" }, { status: 500 });
  }
}