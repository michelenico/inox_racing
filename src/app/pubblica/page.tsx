"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCommunityState } from "@/lib/store";
import { PublishForm } from "./PublishForm";

export default function PubblicaPage() {
  const router = useRouter();
  const { state, ready } = useCommunityState();

  useEffect(() => {
    if (ready && !state.currentUserId) {
      router.replace("/login?next=/pubblica");
    }
  }, [ready, state.currentUserId, router]);

  if (!ready || !state.currentUserId) {
    return (
      <main className="screen">
        <header className="topbar"><h1 className="title">Pubblica</h1></header>
      </main>
    );
  }

  const vehicles = state.vehicles
    .filter((v) => v.owner_id === state.currentUserId)
    .map((v) => ({ id: v.id, make: v.make, model: v.model }));

  return (
    <main className="screen">
      <header className="topbar"><h1 className="title">Pubblica</h1></header>
      <PublishForm vehicles={vehicles} />
    </main>
  );
}
