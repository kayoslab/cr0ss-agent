"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { authClient } from "@/lib/auth-client";

/**
 * Single-user email + password sign-in. Sign-up is normally disabled on the
 * server (ALLOW_SIGNUP !== "true"); the "Create account" toggle only succeeds
 * while ALLOW_SIGNUP is on, used once to bootstrap the owner account.
 */
export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res =
        mode === "sign-in"
          ? await authClient.signIn.email({ email, password })
          : await authClient.signUp.email({ email, password, name: name || email });
      if (res.error) {
        setError(res.error.message ?? "Something went wrong.");
        return;
      }
      router.replace("/");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex h-dvh flex-col items-center justify-center gap-8 bg-background px-4 text-foreground">
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="font-medium text-5xl tracking-tighter">cr0ss agent</h1>
        <p className="max-w-sm text-muted-foreground text-sm">
          Your private networking-recall assistant. Sign in to continue.
        </p>
      </div>

      <form className="flex w-full max-w-sm flex-col gap-3" onSubmit={onSubmit}>
        {mode === "sign-up" ? (
          <input
            autoComplete="name"
            className="rounded-md border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            type="text"
            value={name}
          />
        ) : null}
        <input
          autoComplete="email"
          className="rounded-md border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          type="email"
          value={email}
        />
        <input
          autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
          className="rounded-md border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          minLength={8}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
          type="password"
          value={password}
        />

        {error ? <p className="text-destructive text-sm">{error}</p> : null}

        <button
          className="rounded-md bg-foreground px-4 py-2 font-medium text-background text-sm transition-opacity hover:opacity-90 disabled:opacity-50"
          disabled={busy}
          type="submit"
        >
          {busy ? "…" : mode === "sign-in" ? "Sign in" : "Create account"}
        </button>

        <button
          className="text-muted-foreground text-xs transition-colors hover:text-foreground"
          onClick={() => {
            setError(null);
            setMode(mode === "sign-in" ? "sign-up" : "sign-in");
          }}
          type="button"
        >
          {mode === "sign-in"
            ? "Need to create the owner account?"
            : "Have an account? Sign in"}
        </button>
      </form>
    </main>
  );
}
