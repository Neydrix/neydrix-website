import { NextRequest, NextResponse } from "next/server";

/** Per-request Content Security Policy: only scripts carrying this request's nonce may run. */
export function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const dev = process.env.NODE_ENV === "development";

  // A custom 3D model (optional) needs its own origin plus the Draco/Basis decoders.
  let model = "";
  try { if (process.env.NEXT_PUBLIC_MODEL_URL) model = new URL(process.env.NEXT_PUBLIC_MODEL_URL).origin; } catch {}
  const decoders = process.env.NEXT_PUBLIC_MODEL_URL ? ` https://www.gstatic.com https://cdn.jsdelivr.net ${model}` : "";

  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}${decoders ? " 'wasm-unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src 'self' blob:${decoders}${dev ? " ws: wss:" : ""}`,
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");

  const headers = new Headers(request.headers);
  headers.set("x-nonce", nonce);
  headers.set("Content-Security-Policy", csp);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|.*\\.(?:png|webp|ico|txt)$).*)"] };
