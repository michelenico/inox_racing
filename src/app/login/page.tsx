"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { LoginForm } from "./LoginForm";

function LoginContent() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/";

  return (
    <main className="screen">
      <header className="topbar">
        <div className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Inox Racing Puglia" />
          <div>
            <div className="brand-label">INOX COMMUNITY</div>
            <h1 className="title">Accedi</h1>
          </div>
        </div>
      </header>
      <div className="auth-card stack">
        <LoginForm next={next} />
        <p className="notice">
          Non hai un account?{" "}
          <Link href="/registrazione" style={{ color: "var(--accent-text)", fontWeight: 600 }}>
            Registrati
          </Link>
        </p>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<main className="screen" />}>
      <LoginContent />
    </Suspense>
  );
}
