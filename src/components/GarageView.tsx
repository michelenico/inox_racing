"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FollowButton } from "@/components/FollowButton";
import { IconBack } from "@/components/Icons";
import { mediaUrl } from "@/lib/media";
import { logoutUser, selectFeed, useCommunityState } from "@/lib/store";

export function GarageView({ username }: { username: string }) {
  const router = useRouter();
  const { state, ready } = useCommunityState();

  const profile = state.profiles.find(
    (p) => p.username.toLowerCase() === username.toLowerCase(),
  );

  if (!profile) {
    return (
      <main className="screen">
        <header className="topbar" style={{ justifyContent: "flex-start" }}>
          <Link href="/" className="icon-btn" aria-label="Indietro">
            <IconBack />
          </Link>
          <h1 className="title">Garage</h1>
        </header>
        <div className="empty">
          <h2>{ready ? "Garage non trovato" : "Caricamento..."}</h2>
          <p>{ready ? "Questo profilo non esiste." : ""}</p>
          <Link href="/" className="btn btn-primary" style={{ marginTop: 12 }}>
            Torna al feed
          </Link>
        </div>
      </main>
    );
  }

  const followersCount = state.follows.filter((f) => f.following_id === profile.id).length;
  const followingCount = state.follows.filter((f) => f.follower_id === profile.id).length;
  const vehicles = state.vehicles.filter((v) => v.owner_id === profile.id);
  const posts = selectFeed(state, { authorId: profile.id, limit: 30 });
  const viewerId = state.currentUserId;
  const amIFollowing = viewerId
    ? state.follows.some((f) => f.follower_id === viewerId && f.following_id === profile.id)
    : false;
  const attendedCount = state.event_attendees.filter((a) => a.user_id === profile.id).length;

  const isMe = viewerId === profile.id;
  const avatar = mediaUrl(profile.avatar_key);
  const cover = mediaUrl(profile.cover_key);
  const photos = posts.flatMap((p) => p.media.filter((m) => m.kind === "image")).slice(0, 12);

  return (
    <main className="screen">
      <div className="cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {cover && <img src={cover} alt="" />}
        <Link
          href="/"
          className="icon-btn glass"
          aria-label="Indietro"
          style={{ position: "absolute", top: 20, left: 16, zIndex: 2 }}
        >
          <IconBack />
        </Link>
        <div className="cover-info">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className={`cover-avatar ${profile.is_verified_customer ? "verified" : ""}`}
                src={avatar}
                alt=""
              />
            ) : (
              <span className={`cover-avatar ${profile.is_verified_customer ? "verified" : ""}`} />
            )}
            <div>
              <h1 className="title" style={{ fontSize: 34 }}>{profile.display_name}</h1>
              <span className="post-meta" style={{ fontSize: 13 }}>
                @{profile.username}
                {profile.city ? `, ${profile.city}` : ""}
              </span>
            </div>
          </div>
          <div className="badges">
            {profile.is_verified_customer && <span className="badge badge-accent">Cliente verificato</span>}
            {attendedCount > 0 && <span className="badge glass">{attendedCount} raduni</span>}
          </div>
        </div>
      </div>

      <div className="stack">
        <div className="stats">
          <div className="stat"><b>{followersCount}</b><span>Follower</span></div>
          <div className="stat"><b>{followingCount}</b><span>Seguiti</span></div>
          <div className="stat"><b>{vehicles.length}</b><span>Auto</span></div>
        </div>

        {isMe ? (
          <div style={{ display: "flex", gap: 8 }}>
            <Link href="/garage/nuova-auto" className="btn btn-light" style={{ flex: 1 }}>
              Aggiungi auto
            </Link>
            <button
              type="button"
              className="btn btn-ghost"
              style={{ flex: 1 }}
              onClick={() => {
                logoutUser();
                router.push("/");
              }}
            >
              Esci
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 8 }}>
            <FollowButton
              profileId={profile.id}
              following={amIFollowing}
              loggedIn={!!viewerId}
              large
            />
          </div>
        )}

        {profile.bio && <p className="notice">{profile.bio}</p>}

        <h2 className="title" style={{ fontSize: 26 }}>Auto</h2>
        {vehicles.length ? (
          vehicles.map((v) => (
            <div key={v.id} className="vehicle">
              {v.cover_key ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="vehicle-img" src={mediaUrl(v.cover_key)!} alt="" />
              ) : (
                <span className="vehicle-img" />
              )}
              <div style={{ minWidth: 0 }}>
                <div className="vehicle-name">{v.make} {v.model}</div>
                <div className="post-meta" style={{ fontSize: 13 }}>
                  {[v.year, v.engine].filter(Boolean).join(", ")}
                </div>
                {v.mods && <div className="official">Modifiche: {v.mods.split("\n").length}</div>}
              </div>
            </div>
          ))
        ) : (
          <p className="notice">
            {isMe ? "Il tuo garage è vuoto: aggiungi la tua prima auto." : "Nessuna auto nel garage."}
          </p>
        )}

        {photos.length > 0 && (
          <>
            <h2 className="title" style={{ fontSize: 26 }}>Foto</h2>
            <div className="grid-2">
              {photos.map((m, idx) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={`${m.storage_key.slice(0, 32)}-${idx}`} src={mediaUrl(m.storage_key)!} alt="" loading="lazy" />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
