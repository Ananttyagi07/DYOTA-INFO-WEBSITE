import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { pool } from "./db";
import { SITE_URL } from "./site";

const prod = process.env.NODE_ENV === "production";

export const auth = betterAuth({
  database: pool,
  baseURL: process.env.BETTER_AUTH_URL || SITE_URL,
  trustedOrigins: [SITE_URL], // cross-site auth requests are refused
  emailAndPassword: { enabled: true, minPasswordLength: 8, maxPasswordLength: 128, autoSignIn: true },
  // brute-force and sign-up spam protection (per IP, in memory; use a shared store such as Redis when scaling to many instances)
  rateLimit: { enabled: true, window: 60, max: 60, customRules: { "/get-session": false, "/sign-in/email": { window: 60, max: 5 }, "/sign-up/email": { window: 300, max: 5 } } },
  advanced: { useSecureCookies: prod, defaultCookieAttributes: { httpOnly: true, sameSite: "lax", secure: prod } },
  plugins: [nextCookies()],
});
