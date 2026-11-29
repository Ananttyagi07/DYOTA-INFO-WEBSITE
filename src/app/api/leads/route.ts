import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { leadSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { hasDb } from "@/lib/site";
import { clientIp, forbidden, readJson, sameOrigin } from "@/lib/security";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return forbidden();
  const ip = clientIp(req);
  if (!rateLimit(`lead:${ip}`, 5, 10 * 60_000)) return NextResponse.json({ ok: false, error: "Too many messages. Please try again in a few minutes." }, { status: 429 });

  const body = await readJson(req);
  if (body === undefined) return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    // a filled honeypot looks like success to the bot
    if ((body as { website?: string })?.website) return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form." }, { status: 400 });
  }
  const d = parsed.data;
  if (!hasDb()) return NextResponse.json({ ok: false, error: "Messages are temporarily unavailable. Please email us instead." }, { status: 503 });
  try {
    await pool.query(`INSERT INTO leads (type,name,email,phone,company,message,data) VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [d.type, d.name, d.email, d.phone || null, d.company || null, d.message || null, JSON.stringify(d.data ?? {})]);
  } catch (e) {
    console.error("lead insert failed", e);
    return NextResponse.json({ ok: false, error: "Something went wrong on our side. Please try again." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
