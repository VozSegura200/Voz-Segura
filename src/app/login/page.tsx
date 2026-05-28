import { redirect } from "next/navigation";

import { LoginScreen } from "./LoginScreen";
import { obtenerSesion } from "@/lib/auth";

export default async function LoginPage() {
  const sesion = await obtenerSesion();

  if (sesion) {
    redirect("/dashboard");
  }

  return <LoginScreen />;
}
