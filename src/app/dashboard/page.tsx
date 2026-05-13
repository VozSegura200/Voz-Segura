// src/app/dashboard/page.tsx
import { obtenerSesion } from "@/lib/auth";
import { getDashboardStats } from "@/services/denuncias.service";
import { redirect } from "next/navigation";
import DashboardHome from "@/components/DashboardHome";

type Stats = {
  totales: { total: number; nuevas: number; en_revision: number; en_intervencion: number; cerradas: number; formales: number; desahogos: number; criticas: number };
  porCategoria: { categoria: string; total: number }[];
  recientes: { id: string; tipo: string; estado: string; prioridad: number; fecha_creacion: string; categoria: string; gravedad_sugerida: string }[];
};

const FALLBACK: Stats = {
  totales: { total: 0, nuevas: 0, en_revision: 0, en_intervencion: 0, cerradas: 0, formales: 0, desahogos: 0, criticas: 0 },
  porCategoria: [],
  recientes: [],
};

export default async function DashboardPage() {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/");

  const institucionId = sesion.institucion_id ?? "00000000-0000-0000-0000-000000000001";

  let stats: Stats = FALLBACK;
  try {
    const raw = await getDashboardStats(institucionId);
    stats = raw as unknown as Stats;
  } catch (e) {
    console.error(e);
  }

  return <DashboardHome stats={stats} />;
}