"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCommunityState } from "@/lib/store";

export default function NotifichePage() {
  const router = useRouter();
  const { state, ready } = useCommunityState();

  useEffect(() => {
    if (ready && !state.currentUserId) {
      router.replace("/login?next=/notifiche");
    }
  }, [ready, state.currentUserId, router]);

  return (
    <main className="screen">
      <header className="topbar"><h1 className="title">Notifiche</h1></header>
      <div className="empty">
        <h2>Nessuna notifica</h2>
        <p>Qui vedrai reazioni ai tuoi post, nuovi follower e promemoria dei raduni.</p>
      </div>
    </main>
  );
}
