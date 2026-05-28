import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { verificarToken } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname === "/" ||
    pathname === "/login" ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/api/telegram")
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get("vozsegura_session")?.value;

  if (!token) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    return NextResponse.redirect(new URL("/login", request.url));
  }

  const sesion = await verificarToken(token);

  if (!sesion) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Sesion invalida" }, { status: 401 });
    }

    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("vozsegura_session");
    return response;
  }

  const headers = new Headers(request.headers);
  headers.set("x-user-id", sesion.id);
  headers.set("x-user-rol", sesion.rol);
  headers.set("x-institucion-id", sesion.institucion_id ?? "");

  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/api/denuncias/:path*",
    "/api/implicados/:path*",
    "/api/acciones/:path*",
    "/api/ia/:path*",
    "/api/usuarios/:path*",
    "/api/instituciones/:path*",
  ],
};
