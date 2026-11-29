import type { Metadata } from "next";
import AuthForm from "@/components/courses/AuthForm";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "/my-learning";
  return (
    <section className="px-6 pb-24 pt-36">
      <div className="mx-auto max-w-md">
        <p className="eyebrow mb-3">Learner account</p>
        <h1 className="font-display mb-8 text-4xl font-bold md:text-5xl">Welcome <span className="outline-text">back.</span></h1>
        <AuthForm next={next} initialMode={sp.mode === "signup" ? "signup" : "signin"} />
      </div>
    </section>
  );
}
