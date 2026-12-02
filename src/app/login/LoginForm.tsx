"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/lib/store";

function safeNext(value: string | null) {
  const next = value ?? "/";
  return next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const res = loginUser(email, password);
    if (res.error) {
      setError(res.error);
      setPending(false);
      return;
    }
    router.push(safeNext(next));
  }

  return (
    <form onSubmit={onSubmit} className="form">
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" className="input" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          className="input"
          autoComplete="current-password"
          required
        />
        <span className="hint">Account demo: marco@inoxracingpuglia.it · password123</span>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn btn-primary" disabled={pending}>
        {pending ? "Accesso in corso" : "Accedi"}
      </button>
    </form>
  );
}
