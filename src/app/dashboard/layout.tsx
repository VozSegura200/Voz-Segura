// src/app/dashboard/layout.tsx
import { obtenerSesion } from "@/lib/auth";
import { redirect } from "next/navigation";
import Sidebar from "@/components/ui/Sidebar";
import Header from "@/components/ui/Header";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/");

  return (
    <div className="vs-layout">
      <Sidebar rol={sesion.rol} />
      <div className="vs-main">
        <Header sesion={sesion} />
        <main className="vs-content">{children}</main>
      </div>
    </div>
  );
}