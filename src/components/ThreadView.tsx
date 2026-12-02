"use client";

import { useState } from "react";
import Link from "next/link";
import { IconBack, IconVerified } from "@/components/Icons";
import { timeAgo } from "@/lib/media";
import { createReply, type Profile, useCommunityState } from "@/lib/store";

function AuthorLink({ author }: { author: Profile | undefined }) {
  if (!author) return <span>Utente</span>;
  return (
    <Link
      href={`/garage?u=${encodeURIComponent(author.username)}`}
      style={{ fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6 }}
    >
      {author.display_name}
      {author.is_verified_customer && <IconVerified />}
    </Link>
  );
}

export function ThreadView({ id }: { id: string }) {
  const { state, ready } = useCommunityState();
  const [body, setBody] = useState("");

  const thread = state.forum_threads.find((t) => t.id === id && !t.deleted_at);

  if (!thread) {
    return (
      <main className="screen">
        <header className="topbar" style={{ justifyContent: "flex-start" }}>
          <Link href="/forum" className="icon-btn" aria-label="Torna al forum">
            <IconBack />
          </Link>
          <h1 className="title">Forum</h1>
        </header>
        <div className="empty">
          <h2>{ready ? "Discussione non trovata" : "Caricamento..."}</h2>
          <Link href="/forum" className="btn btn-primary" style={{ marginTop: 12 }}>
            Torna al forum
          </Link>
        </div>
      </main>
    );
  }

  const threadAuthor = state.profiles.find((p) => p.id === thread.author_id);
  const replies = state.forum_replies
    .filter((r) => r.thread_id === thread.id && !r.deleted_at)
    .sort((a, b) => (a.created_at > b.created_at ? 1 : -1));

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim() || !thread) return;
    createReply(thread.id, body);
    setBody("");
  }

  return (
    <main className="screen">
      <header className="topbar" style={{ justifyContent: "flex-start" }}>
        <Link href="/forum" className="icon-btn" aria-label="Torna al forum">
          <IconBack />
        </Link>
        <h1 className="title" style={{ fontSize: 28 }}>{thread.title}</h1>
      </header>
      <div className="stack">
        <article className="auth-card">
          <div className="post-meta" style={{ marginBottom: 8 }}>
            <AuthorLink author={threadAuthor} />, {timeAgo(thread.created_at)}
          </div>
          <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{thread.body}</p>
        </article>
        {replies.map((r) => {
          const author = state.profiles.find((p) => p.id === r.author_id);
          return (
            <article key={r.id} className="event" style={{ display: "block" }}>
              <div className="post-meta" style={{ marginBottom: 6 }}>
                <AuthorLink author={author} />, {timeAgo(r.created_at)}
              </div>
              <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{r.body}</p>
            </article>
          );
        })}
        {thread.is_locked ? (
          <p className="notice">Discussione chiusa: non si possono aggiungere risposte.</p>
        ) : state.currentUserId ? (
          <form onSubmit={onSubmit} className="form">
            <label htmlFor="body" className="hint">La tua risposta</label>
            <textarea
              id="body"
              name="body"
              className="textarea"
              required
              maxLength={5000}
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            <button className="btn btn-primary">Rispondi</button>
          </form>
        ) : (
          <Link href={`/login?next=${encodeURIComponent(`/forum/thread?id=${thread.id}`)}`} className="btn btn-primary">
            Accedi per rispondere
          </Link>
        )}
      </div>
    </main>
  );
}
