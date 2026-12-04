import { NextResponse } from "next/server";
import { log } from "@/lib/logger";
 
// O proxy roda ANTES de cada requisição que combina com o "matcher".
// Aqui ele só registra no log as chamadas feitas à API.
export function proxy(request) {
  log.info(`${request.method} ${request.nextUrl.pathname}${request.nextUrl.search}`);
  return NextResponse.next();
}
 
export const config = {
  matcher: "/api/:path*",
};