"use client";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";

export default function SignOut() {
  const router = useRouter();
  return <button className="btn btn-ghost no-arrow" onClick={async () => { await signOut(); router.push("/"); router.refresh(); }}>Sign out</button>;
}
