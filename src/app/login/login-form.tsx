"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/browser";
import { buttonStyles, Field, inputStyles } from "@/components/ui";

export function LoginForm() {
  const router = useRouter();
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function sendCode(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    const trimmed = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
      setError("Enter a valid email address");
      return;
    }
    setBusy(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({ email: trimmed, options: { shouldCreateUser: true } });
    setBusy(false);
    if (error) {
      setError(error.status === 429 ? "Too many attempts. Please wait a minute and try again." : "We couldn't send the code. Please try again.");
      return;
    }
    setEmail(trimmed);
    setStep("code");
  }

  async function verify(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    if (!/^[0-9]{6}$/.test(code.trim())) {
      setError("The code is 6 digits");
      return;
    }
    setBusy(true);
    const supabase = createClient();
    const { error } = await supabase.auth.verifyOtp({ email, token: code.trim(), type: "email" });
    if (error) {
      setBusy(false);
      setError("That code didn't work. Check it, or send a new one.");
      return;
    }
    router.replace("/app");
    router.refresh();
  }

  if (step === "code") {
    return (
      <form onSubmit={verify} className="flex flex-col gap-4" noValidate>
        <p className="rounded-xl bg-white px-4 py-3 text-base">
          We sent a code to <b>{email}</b>.
        </p>
        <Field label="6-digit code" htmlFor="code" error={error}>
          <input
            id="code"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            className={`${inputStyles} text-center text-2xl font-bold tracking-[0.4em]`}
            autoFocus
          />
        </Field>
        <button type="submit" className={buttonStyles.primary} disabled={busy}>
          {busy ? "Checking…" : "Sign in"}
        </button>
        <button
          type="button"
          className="min-h-11 text-sm font-semibold text-deep underline"
          onClick={() => {
            setStep("email");
            setCode("");
            setError(null);
          }}
        >
          Use a different email or send a new code
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={sendCode} className="flex flex-col gap-4" noValidate>
      <Field label="Email" htmlFor="email" error={error}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputStyles}
          placeholder="you@yourbusiness.co.uk"
          autoFocus
        />
      </Field>
      <button type="submit" className={buttonStyles.primary} disabled={busy}>
        {busy ? "Sending…" : "Send my code"}
      </button>
    </form>
  );
}
