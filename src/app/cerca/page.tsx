"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { IconVerified } from "@/components/Icons";
import { useCommunityState } from "@/lib/store";

function CercaContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);
  const { state } = useCommunityState();

  const term = query.trim().toLowerCase();
  const people =
    term.length >= 2
      ? state.profiles
          .filter(
            (p) =>
              p.username.toLowerCase().includes(term) ||
              p.display_name.toLowerCase().includes(term),
          )
          .slice(0, 20)
      : [];

  return (
    <main className="screen">
      <header className="topbar"><h1 className="title">Cerca</h1></header>
      <form
        className="form"
        role="search"
        onSubmit={(e) => e.preventDefault()}
      >
        <label htmlFor="q" className="hint">Cerca un appassionato per nome o username</label>
        <input
          id="q"
          name="q"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="input"
          autoFocus
        />
      </form>
      <div className="stack" style={{ marginTop: 16 }}>
        {people.map((p) => (
          <Link key={p.username} href={`/garage?u=${encodeURIComponent(p.username)}`} className="vehicle">
            <span className="avatar" />
            <span>
              <strong style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
                {p.display_name}
                {p.is_verified_customer && <IconVerified />}
              </strong>
              <span className="post-meta" style={{ display: "block" }}>
                @{p.username}
                {p.city ? `, ${p.city}` : ""}
              </span>
            </span>
          </Link>
        ))}
        {term.length >= 2 && people.length === 0 && (
          <p className="notice">Nessun risultato per «{query.trim()}».</p>
        )}
      </div>
    </main>
  );
}

export default function CercaPage() {
  return (
    <Suspense fallback={<main className="screen" />}>
      <CercaContent />
    </Suspense>
  );
}
