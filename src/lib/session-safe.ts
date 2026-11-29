import "server-only";
import { getSession } from "./session";
import { hasDb } from "./site";

/** Session lookup that never throws (e.g. when no database is configured). */
export async function getSessionSafe() {
  if (!hasDb()) return null;
  try { return await getSession(); } catch { return null; }
}
