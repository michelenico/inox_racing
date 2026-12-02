"use client";

import { useEffect, useState } from "react";
import type { FeedPost } from "./feed";

export type UserAccount = {
  id: string;
  email: string;
  password: string;
};

export type Profile = {
  id: string;
  username: string;
  display_name: string;
  city: string | null;
  bio: string | null;
  avatar_key: string | null;
  cover_key: string | null;
  is_verified_customer: boolean;
  role: "user" | "admin";
  created_at: string;
};

export type Vehicle = {
  id: string;
  owner_id: string;
  make: string;
  model: string;
  year: number | null;
  engine: string | null;
  mods: string | null;
  cover_key: string | null;
  created_at: string;
};

export type PostRecord = {
  id: string;
  author_id: string;
  vehicle_id: string | null;
  caption: string | null;
  city: string | null;
  created_at: string;
  deleted_at: string | null;
};

export type PostMediaRecord = {
  id: string;
  post_id: string;
  kind: "image" | "video";
  storage_key: string;
  width: number;
  height: number;
  position: number;
};

export type ReactionRecord = {
  post_id: string;
  user_id: string;
  emoji: string;
  created_at: string;
};

export type FollowRecord = {
  follower_id: string;
  following_id: string;
  created_at: string;
};

export type SavedPostRecord = {
  user_id: string;
  post_id: string;
  created_at: string;
};

export type ForumCategory = {
  id: number;
  slug: string;
  name: string;
  description: string;
  position: number;
};

export type ForumThread = {
  id: string;
  category_id: number;
  author_id: string;
  title: string;
  body: string;
  is_locked: boolean;
  created_at: string;
  last_activity_at: string;
  deleted_at: string | null;
};

export type ForumReply = {
  id: string;
  thread_id: string;
  author_id: string;
  body: string;
  created_at: string;
  deleted_at: string | null;
};

export type EventRecord = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  starts_at: string;
  venue: string;
  city: string;
  lat: number | null;
  lng: number | null;
  is_official: boolean;
};

export type EventAttendee = {
  event_id: string;
  user_id: string;
};

export type CommunityState = {
  currentUserId: string | null;
  users: UserAccount[];
  profiles: Profile[];
  vehicles: Vehicle[];
  posts: PostRecord[];
  post_media: PostMediaRecord[];
  reactions: ReactionRecord[];
  follows: FollowRecord[];
  saved_posts: SavedPostRecord[];
  forum_categories: ForumCategory[];
  forum_threads: ForumThread[];
  forum_replies: ForumReply[];
  events: EventRecord[];
  event_attendees: EventAttendee[];
};

const STORAGE_KEY = "inox_community_state_v1";

// Fixed reference timestamp so static prerender & initial hydration match cleanly.
const BASE_TS = Date.UTC(2026, 11, 2, 18, 0, 0);
const hoursAgo = (h: number) => new Date(BASE_TS - h * 3600 * 1000).toISOString();
const daysFromBase = (d: number, hour = 10) => {
  const dt = new Date(BASE_TS + d * 86400 * 1000);
  dt.setUTCHours(hour, 0, 0, 0);
  return dt.toISOString();
};

function createSeedState(): CommunityState {
  const u1 = "11111111-1111-4111-8111-111111111111";
  const u2 = "22222222-2222-4222-8222-222222222222";
  const u3 = "33333333-3333-4333-8333-333333333333";

  const v1 = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa1";
  const v2 = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa2";
  const v3 = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaa3";

  const p1 = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb1";
  const p2 = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb2";
  const p3 = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbb3";

  const t1 = "cccccccc-cccc-4ccc-8ccc-ccccccccccc1";
  const t2 = "cccccccc-cccc-4ccc-8ccc-ccccccccccc2";

  const e1 = "dddddddd-dddd-4ddd-8ddd-ddddddddddd1";
  const e2 = "dddddddd-dddd-4ddd-8ddd-ddddddddddd2";

  return {
    currentUserId: null,
    users: [
      { id: u1, email: "marco@inoxracingpuglia.it", password: "password123" },
      { id: u2, email: "luca@inoxracingpuglia.it", password: "password123" },
      { id: u3, email: "giulia@inoxracingpuglia.it", password: "password123" },
    ],
    profiles: [
      {
        id: u1,
        username: "marco_r",
        display_name: "Marco Rinaldi",
        city: "Bari",
        bio: "Appassionato di scarichi artigianali e track day in Puglia.",
        avatar_key: null,
        cover_key: "demo/golf-gti.svg",
        is_verified_customer: true,
        role: "admin",
        created_at: hoursAgo(240),
      },
      {
        id: u2,
        username: "luca_rs3",
        display_name: "Luca Ferri",
        city: "Lecce",
        bio: "5 cilindri e sound inconfondibile.",
        avatar_key: null,
        cover_key: "demo/rs3-8y.svg",
        is_verified_customer: true,
        role: "user",
        created_at: hoursAgo(200),
      },
      {
        id: u3,
        username: "giulia_595",
        display_name: "Giulia Moretti",
        city: "Taranto",
        bio: "Scorpione sempre pronto per i raduni del weekend.",
        avatar_key: null,
        cover_key: "demo/abarth-595.svg",
        is_verified_customer: false,
        role: "user",
        created_at: hoursAgo(150),
      },
    ],
    vehicles: [
      {
        id: v1,
        owner_id: u1,
        make: "Volkswagen",
        model: "Golf 8 GTI Clubsport",
        year: 2023,
        engine: "2.0 TSI",
        mods: "Scarico completo Inox Racing\nDownpipe skat\nAssetto KW V3",
        cover_key: "demo/golf-gti.svg",
        created_at: hoursAgo(220),
      },
      {
        id: v2,
        owner_id: u2,
        make: "Audi",
        model: "RS3 8Y",
        year: 2022,
        engine: "2.5 TFSI",
        mods: "Terminale valvolare Inox\nAspirazione in carbonio",
        cover_key: "demo/rs3-8y.svg",
        created_at: hoursAgo(180),
      },
      {
        id: v3,
        owner_id: u3,
        make: "Abarth",
        model: "595 Competizione",
        year: 2021,
        engine: "1.4 T-Jet",
        mods: "Centrale diretto Inox\nAssetto Bilstein B14",
        cover_key: "demo/abarth-595.svg",
        created_at: hoursAgo(140),
      },
    ],
    posts: [
      {
        id: p1,
        author_id: u1,
        vehicle_id: v1,
        caption: "Nuovo centrale e terminale montati stamattina in officina. A valvola aperta canta che è un piacere!",
        city: "Bari",
        created_at: hoursAgo(3),
        deleted_at: null,
      },
      {
        id: p2,
        author_id: u2,
        vehicle_id: v2,
        caption: "Tramonto sul lungomare di Otranto dopo il giro domenicale.",
        city: "Lecce",
        created_at: hoursAgo(11),
        deleted_at: null,
      },
      {
        id: p3,
        author_id: u3,
        vehicle_id: v3,
        caption: "Pronta per il prossimo raduno serale in Puglia!",
        city: "Taranto",
        created_at: hoursAgo(28),
        deleted_at: null,
      },
    ],
    post_media: [
      { id: "m1", post_id: p1, kind: "image", storage_key: "demo/golf-gti.svg", width: 800, height: 1000, position: 0 },
      { id: "m2", post_id: p2, kind: "image", storage_key: "demo/rs3-8y.svg", width: 800, height: 1000, position: 0 },
      { id: "m3", post_id: p3, kind: "image", storage_key: "demo/abarth-595.svg", width: 800, height: 1000, position: 0 },
    ],
    reactions: [
      { post_id: p1, user_id: u2, emoji: "🔥", created_at: hoursAgo(2) },
      { post_id: p1, user_id: u3, emoji: "🔥", created_at: hoursAgo(1) },
      { post_id: p2, user_id: u1, emoji: "😍", created_at: hoursAgo(8) },
      { post_id: p3, user_id: u1, emoji: "💨", created_at: hoursAgo(20) },
    ],
    follows: [
      { follower_id: u1, following_id: u2, created_at: hoursAgo(100) },
      { follower_id: u2, following_id: u1, created_at: hoursAgo(90) },
    ],
    saved_posts: [],
    forum_categories: [
      { id: 1, slug: "presentazioni", name: "Presentazioni", description: "Presentati e mostra la tua auto", position: 1 },
      { id: 2, slug: "scarichi", name: "Scarichi e sound", description: "Impianti, terminali, sound", position: 2 },
      { id: 3, slug: "elaborazioni", name: "Elaborazioni", description: "Motore, assetto, estetica", position: 3 },
      { id: 4, slug: "raduni", name: "Raduni ed eventi", description: "Organizzazione e resoconti", position: 4 },
      { id: 5, slug: "mercatino", name: "Mercatino", description: "Compro, vendo, scambio", position: 5 },
    ],
    forum_threads: [
      {
        id: t1,
        category_id: 2,
        author_id: u1,
        title: "Sound scarico valvolare su 2.0 TSI: esperienze e consigli",
        body: "Chi ha montato il terminale valvolare Inox su piattaforma MQB? Come vi trovate a valvola chiusa in autostrada?",
        is_locked: false,
        created_at: hoursAgo(36),
        last_activity_at: hoursAgo(5),
        deleted_at: null,
      },
      {
        id: t2,
        category_id: 4,
        author_id: u2,
        title: "Punto d'incontro partenza da Lecce per il raduno di Bari",
        body: "Ci troviamo alle 18:30 al piazzale vicino allo svincolo per partire tutti insieme verso Bari.",
        is_locked: false,
        created_at: hoursAgo(48),
        last_activity_at: hoursAgo(14),
        deleted_at: null,
      },
    ],
    forum_replies: [
      {
        id: "r1",
        thread_id: t1,
        author_id: u2,
        body: "Zero risonanze a valvola chiusa fino a 130 km/h, poi quando apri in galleria cambia completamente faccia.",
        created_at: hoursAgo(5),
        deleted_at: null,
      },
    ],
    events: [
      {
        id: e1,
        slug: "raduno-inox-bari",
        title: "Raduno Serale Inox Racing",
        description: "Incontro serale con esposizione auto e sound check.",
        starts_at: daysFromBase(7, 19),
        venue: "Lungomare Imperatore Augusto",
        city: "Bari",
        lat: 41.1281,
        lng: 16.8719,
        is_official: true,
      },
      {
        id: e2,
        slug: "coffee-cars-salento",
        title: "Cars & Coffee Salento",
        description: "Ritrovo mattutino aperto a tutti gli appassionati.",
        starts_at: daysFromBase(18, 9),
        venue: "Piazza Mazzini",
        city: "Lecce",
        lat: 40.3529,
        lng: 18.1743,
        is_official: false,
      },
    ],
    event_attendees: [
      { event_id: e1, user_id: u1 },
      { event_id: e1, user_id: u2 },
    ],
  };
}

const SEED_STATE: CommunityState = createSeedState();
let memoryState: CommunityState = createSeedState();
let loadedFromStorage = false;
const listeners = new Set<() => void>();

function readStorage(): CommunityState {
  if (typeof window === "undefined") return SEED_STATE;
  if (!loadedFromStorage) {
    loadedFromStorage = true;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CommunityState>;
        memoryState = { ...createSeedState(), ...parsed };
      }
    } catch {
      memoryState = createSeedState();
    }
  }
  return memoryState;
}

function writeStorage(next: CommunityState) {
  memoryState = next;
  loadedFromStorage = true;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors so in-session state keeps working
    }
  }
  listeners.forEach((fn) => fn());
}

function makeId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function useCommunityState(): { state: CommunityState; ready: boolean } {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<CommunityState>(SEED_STATE);

  useEffect(() => {
    setState(readStorage());
    setReady(true);
    const onChange = () => setState({ ...readStorage() });
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        loadedFromStorage = false;
        setState({ ...readStorage() });
      }
    };
    listeners.add(onChange);
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(onChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return { state, ready };
}

export function getCurrentProfile(state: CommunityState): Profile | null {
  if (!state.currentUserId) return null;
  return state.profiles.find((p) => p.id === state.currentUserId) ?? null;
}

export function loginUser(email: string, password: string): { error?: string } {
  const state = readStorage();
  const cleanEmail = email.trim().toLowerCase();
  const user = state.users.find((u) => u.email.toLowerCase() === cleanEmail && u.password === password);
  if (!user) return { error: "Email o password non corrette." };
  writeStorage({ ...state, currentUserId: user.id });
  return {};
}

export function registerUser(input: {
  username: string;
  displayName: string;
  email: string;
  password: string;
}): { error?: string } {
  const state = readStorage();
  const username = input.username.trim().toLowerCase();
  const displayName = input.displayName.trim() || username;
  const email = input.email.trim().toLowerCase();

  if (!/^[a-z0-9_.]{3,24}$/.test(username)) {
    return { error: "Lo username deve avere da 3 a 24 caratteri: lettere minuscole, numeri, punto o trattino basso." };
  }
  if (input.password.length < 8) {
    return { error: "La password deve avere almeno 8 caratteri." };
  }
  if (state.profiles.some((p) => p.username.toLowerCase() === username)) {
    return { error: "Questo username è già in uso. Scegline un altro." };
  }
  if (state.users.some((u) => u.email.toLowerCase() === email)) {
    return { error: "Registrazione non riuscita. Esiste già un account con questa email." };
  }

  const id = makeId();
  const newUser: UserAccount = { id, email, password: input.password };
  const newProfile: Profile = {
    id,
    username,
    display_name: displayName,
    city: null,
    bio: null,
    avatar_key: null,
    cover_key: null,
    is_verified_customer: false,
    role: "user",
    created_at: new Date().toISOString(),
  };

  writeStorage({
    ...state,
    currentUserId: id,
    users: [...state.users, newUser],
    profiles: [...state.profiles, newProfile],
  });
  return {};
}

export function logoutUser() {
  const state = readStorage();
  writeStorage({ ...state, currentUserId: null });
}

export function selectFeed(
  state: CommunityState,
  opts: { authorId?: string; followingOnly?: boolean; limit?: number } = {},
): FeedPost[] {
  const viewerId = state.currentUserId;
  const followingIds = viewerId
    ? state.follows.filter((f) => f.follower_id === viewerId).map((f) => f.following_id)
    : [];

  let rows = state.posts.filter((p) => !p.deleted_at);
  if (opts.authorId) rows = rows.filter((p) => p.author_id === opts.authorId);
  if (opts.followingOnly) rows = rows.filter((p) => followingIds.includes(p.author_id));

  rows = [...rows]
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
    .slice(0, opts.limit ?? 20);

  return rows.map((p) => {
    const author = state.profiles.find((pr) => pr.id === p.author_id) ?? {
      id: p.author_id,
      username: "utente",
      display_name: "Utente",
      avatar_key: null,
      is_verified_customer: false,
    };
    const vehicle = p.vehicle_id ? state.vehicles.find((v) => v.id === p.vehicle_id) ?? null : null;
    const media = state.post_media
      .filter((m) => m.post_id === p.id)
      .sort((a, b) => a.position - b.position)
      .map((m) => ({ storage_key: m.storage_key, kind: m.kind, position: m.position }));

    const postReactions = state.reactions.filter((r) => r.post_id === p.id);
    const countMap = new Map<string, number>();
    for (const r of postReactions) {
      countMap.set(r.emoji, (countMap.get(r.emoji) ?? 0) + 1);
    }
    const reactions = Array.from(countMap.entries())
      .map(([emoji, total]) => ({ emoji, total }))
      .sort((a, b) => b.total - a.total);

    const myReaction = viewerId
      ? postReactions.find((r) => r.user_id === viewerId)?.emoji ?? null
      : null;
    const saved = viewerId
      ? state.saved_posts.some((s) => s.user_id === viewerId && s.post_id === p.id)
      : false;

    return {
      id: p.id,
      caption: p.caption,
      city: p.city,
      created_at: p.created_at,
      author: {
        id: author.id,
        username: author.username,
        display_name: author.display_name,
        avatar_key: author.avatar_key,
        is_verified_customer: author.is_verified_customer,
      },
      vehicle: vehicle ? { make: vehicle.make, model: vehicle.model } : null,
      media,
      reactions,
      myReaction,
      saved,
      following: followingIds.includes(author.id),
    };
  });
}

export function setReaction(postId: string, emoji: string | null) {
  const state = readStorage();
  const userId = state.currentUserId;
  if (!userId) return;
  const filtered = state.reactions.filter((r) => !(r.post_id === postId && r.user_id === userId));
  if (emoji === null) {
    writeStorage({ ...state, reactions: filtered });
    return;
  }
  const clean = emoji.trim();
  if (!clean || clean.length > 16) return;
  writeStorage({
    ...state,
    reactions: [
      ...filtered,
      { post_id: postId, user_id: userId, emoji: clean, created_at: new Date().toISOString() },
    ],
  });
}

export function toggleSave(postId: string, save: boolean) {
  const state = readStorage();
  const userId = state.currentUserId;
  if (!userId) return;
  const filtered = state.saved_posts.filter((s) => !(s.post_id === postId && s.user_id === userId));
  writeStorage({
    ...state,
    saved_posts: save
      ? [...filtered, { post_id: postId, user_id: userId, created_at: new Date().toISOString() }]
      : filtered,
  });
}

export function toggleFollow(profileId: string, follow: boolean) {
  const state = readStorage();
  const userId = state.currentUserId;
  if (!userId || userId === profileId) return;
  const filtered = state.follows.filter((f) => !(f.follower_id === userId && f.following_id === profileId));
  writeStorage({
    ...state,
    follows: follow
      ? [...filtered, { follower_id: userId, following_id: profileId, created_at: new Date().toISOString() }]
      : filtered,
  });
}

export function toggleAttendance(eventId: string, attend: boolean) {
  const state = readStorage();
  const userId = state.currentUserId;
  if (!userId) return;
  const filtered = state.event_attendees.filter((a) => !(a.event_id === eventId && a.user_id === userId));
  writeStorage({
    ...state,
    event_attendees: attend ? [...filtered, { event_id: eventId, user_id: userId }] : filtered,
  });
}

export function createPost(input: {
  caption: string;
  city: string;
  vehicleId: string | null;
  media: { dataUrl: string; width: number; height: number }[];
}) {
  const state = readStorage();
  const userId = state.currentUserId;
  if (!userId) throw new Error("Accedi per continuare");
  if (input.media.length === 0 || input.media.length > 10) throw new Error("Aggiungi da 1 a 10 foto");

  const postId = makeId();
  const newPost: PostRecord = {
    id: postId,
    author_id: userId,
    vehicle_id: input.vehicleId || null,
    caption: input.caption.trim() || null,
    city: input.city.trim() || null,
    created_at: new Date().toISOString(),
    deleted_at: null,
  };
  const newMedia: PostMediaRecord[] = input.media.map((m, i) => ({
    id: makeId(),
    post_id: postId,
    kind: "image",
    storage_key: m.dataUrl,
    width: m.width,
    height: m.height,
    position: i,
  }));

  writeStorage({
    ...state,
    posts: [newPost, ...state.posts],
    post_media: [...state.post_media, ...newMedia],
  });
}

export function addVehicle(input: {
  make: string;
  model: string;
  year: number | null;
  engine: string | null;
  mods: string | null;
}): string | null {
  const state = readStorage();
  const userId = state.currentUserId;
  if (!userId) return null;
  const vehicle: Vehicle = {
    id: makeId(),
    owner_id: userId,
    make: input.make.trim(),
    model: input.model.trim(),
    year: input.year,
    engine: input.engine?.trim() || null,
    mods: input.mods?.trim() || null,
    cover_key: null,
    created_at: new Date().toISOString(),
  };
  writeStorage({ ...state, vehicles: [...state.vehicles, vehicle] });
  const me = state.profiles.find((p) => p.id === userId);
  return me?.username ?? null;
}

export function createThread(input: { categoryId: number; title: string; body: string }): string | null {
  const state = readStorage();
  const userId = state.currentUserId;
  if (!userId) return null;
  const now = new Date().toISOString();
  const id = makeId();
  const thread: ForumThread = {
    id,
    category_id: input.categoryId,
    author_id: userId,
    title: input.title.trim(),
    body: input.body.trim(),
    is_locked: false,
    created_at: now,
    last_activity_at: now,
    deleted_at: null,
  };
  writeStorage({ ...state, forum_threads: [thread, ...state.forum_threads] });
  return id;
}

export function createReply(threadId: string, body: string) {
  const state = readStorage();
  const userId = state.currentUserId;
  if (!userId) return;
  const clean = body.trim();
  if (!clean) return;
  const now = new Date().toISOString();
  const reply: ForumReply = {
    id: makeId(),
    thread_id: threadId,
    author_id: userId,
    body: clean,
    created_at: now,
    deleted_at: null,
  };
  const threads = state.forum_threads.map((t) =>
    t.id === threadId ? { ...t, last_activity_at: now } : t,
  );
  writeStorage({
    ...state,
    forum_threads: threads,
    forum_replies: [...state.forum_replies, reply],
  });
}

export const SEED_USERNAMES = ["marco_r", "luca_rs3", "giulia_595"];
export const SEED_THREAD_IDS = [
  "cccccccc-cccc-4ccc-8ccc-ccccccccccc1",
  "cccccccc-cccc-4ccc-8ccc-ccccccccccc2",
];
