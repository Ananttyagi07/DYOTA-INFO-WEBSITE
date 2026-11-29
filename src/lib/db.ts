import { Pool } from "pg";

// One pool per server instance. Neon's pooled endpoint handles the fan-out.
const g = globalThis as unknown as { __pool?: Pool };
export const pool = g.__pool ?? new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
if (process.env.NODE_ENV !== "production") g.__pool = pool;
