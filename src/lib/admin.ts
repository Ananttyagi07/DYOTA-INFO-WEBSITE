import { notFound } from "next/navigation";
import { getSession } from "./session";

const allow = () => (process.env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);

export const isAdminEmail = (email?: string | null) => !!email && allow().includes(email.toLowerCase());

/** Server-side gate for every admin page and action. Non-admins get a plain 404 so the panel isn't discoverable. */
export async function requireAdmin() {
  const s = await getSession();
  if (!s || !isAdminEmail(s.user.email)) notFound();
  return s;
}
