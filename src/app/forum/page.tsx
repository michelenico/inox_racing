"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { timeAgo } from "@/lib/media";
import { useCommunityState } from "@/lib/store";

function ForumContent() {
  const searchParams = useSearchParams();
  const categoria = searchParams.get("categoria");
  const { state } = useCommunityState();

  const categories = [...state.forum_categories].sort((a, b) => a.position - b.position);
  const active = categories.find((c) => c.slug === categoria);

  const threads = state.forum_threads
    .filter((t) => !t.deleted_at && (!active || t.category_id === active.id))
    .sort((a, b) => (a.last_activity_at < b.last_activity_at ? 1 : -1))
    .slice(0, 40);

  return (
    <main className="screen">
      <header className="topbar">
        <h1 className="title">Forum</h1>
        <Link
          href={`/forum/nuova${active ? `?categoria=${active.slug}` : ""}`}
          className="btn btn-primary"
          style={{ height: 44 }}
        >
          Nuova discussione
        </Link>
      </header>

      <nav className="chips" aria-label="Categorie">
        <Link href="/forum" className="chip" aria-current={!active ? "page" : undefined}>
          Tutte
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/forum?categoria=${c.slug}`}
            className="chip"
            aria-current={active?.id === c.id ? "page" : undefined}
          >
            {c.name}
          </Link>
        ))}
      </nav>

      {threads.length === 0 ? (
        <div className="empty">
          <h2>Nessuna discussione</h2>
          <p>Apri tu la prima.</p>
        </div>
      ) : (
        <div className="stack">
          {threads.map((t) => {
            const cat = categories.find((c) => c.id === t.category_id);
            const author = state.profiles.find((p) => p.id === t.author_id);
            const n = state.forum_replies.filter((r) => r.thread_id === t.id && !r.deleted_at).length;
            return (
              <Link
                key={t.id}
                href={`/forum/thread?id=${encodeURIComponent(t.id)}`}
                className="event"
                style={{ display: "block" }}
              >
                <div className="event-title" style={{ fontSize: 20 }}>{t.title}</div>
                <div className="post-meta" style={{ fontSize: 13, marginTop: 4 }}>
                  {cat?.name}, di {author?.display_name ?? "Utente"},{" "}
                  {n === 1 ? "1 risposta" : `${n} risposte`}, {timeAgo(t.last_activity_at)}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default function ForumPage() {
  return (
    <Suspense fallback={<main className="screen" />}>
      <ForumContent />
    </Suspense>
  );
}
