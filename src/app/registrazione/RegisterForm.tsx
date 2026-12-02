"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "@/lib/store";

export function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const res = registerUser({
      username: String(form.get("username") ?? ""),
      displayName: String(form.get("display_name") ?? ""),
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
    });
    if (res.error) {
      setError(res.error);
      setPending(false);
      return;
    }
    router.push("/");
  }

  return (
    <form onSubmit={onSubmit} className="form">
      <div className="field">
        <label htmlFor="username">Username</label>
        <input
          id="username"
          name="username"
          className="input"
          autoComplete="username"
          required
          minLength={3}
          maxLength={24}
          pattern="[a-z0-9_.]{3,24}"
        />
        <span className="hint">Sarà l&apos;indirizzo del tuo garage, per esempio /garage?u=marco_r</span>
      </div>
      <div className="field">
        <label htmlFor="display_name">Nome visibile</label>
        <input id="display_name" name="display_name" className="input" maxLength={60} />
      </div>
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
          autoComplete="new-password"
          minLength={8}
          required
        />
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn btn-primary" disabled={pending}>
        {pending ? "Creazione account" : "Crea account"}
      </button>
    </form>
  );
}
