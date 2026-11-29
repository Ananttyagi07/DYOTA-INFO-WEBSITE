import "server-only";
import { NextResponse } from "next/server";
import { SITE_URL } from "./site";

/** CSRF defence for cookie-authenticated JSON endpoints: the browser must say the request came from our own site. */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false; // browsers always send Origin on cross-site and fetch() POSTs
  const allowed = new Set([new URL(SITE_URL).origin, new URL(req.url).origin]);
  return allowed.has(origin);
}

export const forbidden = () => NextResponse.json({ error: "Forbidden." }, { status: 403 });

/** Read a JSON body with a hard size cap, so nobody can post megabytes at us. Returns undefined when invalid or too large. */
export async function readJson(req: Request, maxBytes = 20_000): Promise<unknown | undefined> {
  const len = Number(req.headers.get("content-length") ?? 0);
  if (len > maxBytes) return undefined;
  const text = await req.text();
  if (text.length > maxBytes) return undefined;
  try { return JSON.parse(text); } catch { return undefined; }
}

export const clientIp = (req: Request) => (req.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim().slice(0, 64);
