"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createThread, useCommunityState } from "@/lib/store";

function NewThreadContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoria = searchParams.get("categoria");
  const { state, ready } = useCommunityState();

  useEffect(() => {
    if (ready && !state.currentUserId) {
      router.replace("/login?next=/forum/nuova");
    }
  }, [ready, state.currentUserId, router]);

  const categories = [...state.forum_categories].sort((a, b) => a.position - b.position);
  const defaultCategory = categories.find((c) => c.slug === categoria)?.id ?? categories[0]?.id;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const id = createThread({
      categoryId: Number(form.get("category")),
      title: String(form.get("title") ?? ""),
      body: String(form.get("body") ?? ""),
    });
    router.push(id ? `/forum/thread?id=${encodeURIComponent(id)}` : "/forum");
  }

  return (
    <main className="screen">
      <header className="topbar"><h1 className="title">Nuova discussione</h1></header>
      <form onSubmit={onSubmit} className="form auth-card">
        <div className="field">
          <label htmlFor="category">Categoria</label>
          <select id="category" name="category" className="select" defaultValue={defaultCategory}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="title">Titolo</label>
          <input id="title" name="title" className="input" required minLength={3} maxLength={140} />
        </div>
        <div className="field">
          <label htmlFor="body">Testo</label>
          <textarea id="body" name="body" className="textarea" required maxLength={10000} />
        </div>
        <button className="btn btn-primary">Pubblica discussione</button>
      </form>
    </main>
  );
}

export default function NewThreadPage() {
  return (
    <Suspense fallback={<main className="screen" />}>
      <NewThreadContent />
    </Suspense>
  );
}
