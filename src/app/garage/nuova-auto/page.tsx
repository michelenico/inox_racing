"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { addVehicle, useCommunityState } from "@/lib/store";

export default function NewVehiclePage() {
  const router = useRouter();
  const { state, ready } = useCommunityState();

  useEffect(() => {
    if (ready && !state.currentUserId) {
      router.replace("/login?next=/garage/nuova-auto");
    }
  }, [ready, state.currentUserId, router]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const year = Number(form.get("year")) || null;
    const username = addVehicle({
      make: String(form.get("make") ?? ""),
      model: String(form.get("model") ?? ""),
      year,
      engine: String(form.get("engine") ?? ""),
      mods: String(form.get("mods") ?? ""),
    });
    router.push(username ? `/garage?u=${encodeURIComponent(username)}` : "/");
  }

  return (
    <main className="screen">
      <header className="topbar"><h1 className="title">Aggiungi auto</h1></header>
      <form onSubmit={onSubmit} className="form auth-card">
        <div className="field">
          <label htmlFor="make">Marca</label>
          <input id="make" name="make" className="input" required maxLength={40} />
        </div>
        <div className="field">
          <label htmlFor="model">Modello</label>
          <input id="model" name="model" className="input" required maxLength={60} />
        </div>
        <div className="field">
          <label htmlFor="year">Anno</label>
          <input id="year" name="year" type="number" min={1900} max={2100} className="input" />
        </div>
        <div className="field">
          <label htmlFor="engine">Motorizzazione</label>
          <input id="engine" name="engine" className="input" maxLength={80} />
        </div>
        <div className="field">
          <label htmlFor="mods">Modifiche</label>
          <textarea id="mods" name="mods" className="textarea" maxLength={2000} />
          <span className="hint">Una modifica per riga.</span>
        </div>
        <button className="btn btn-primary">Salva auto</button>
      </form>
    </main>
  );
}
