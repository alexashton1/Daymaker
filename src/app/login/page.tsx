import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 py-10">
      <Link href="/" aria-label="DAYMAKER home">
        <Logo />
      </Link>
      <h1 className="mt-10 font-display text-4xl font-extrabold tracking-tight">Get your free page</h1>
      <p className="mt-2 text-lg text-muted">Enter your email. We&apos;ll send you a 6-digit code. No password to remember.</p>
      <div className="mt-8">
        <LoginForm />
      </div>
      <p className="mt-8 text-sm text-muted">
        By continuing you agree to our{" "}
        <Link href="/terms" className="underline">
          terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="underline">
          privacy policy
        </Link>
        .
      </p>
    </main>
  );
}
