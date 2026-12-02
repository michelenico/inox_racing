import type { SupabaseClient, User } from "@supabase/supabase-js";

export const MOCK_COOKIE_NAME = "inox_mock_user";

export function hasRealSupabaseConfig() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

type CookieAdapter = {
  get: (name: string) => string | undefined;
  set: (name: string, value: string, options?: Record<string, unknown>) => void;
};

type UserRecord = {
  id: string;
  email: string;
  password: string;
};

type Row = Record<string, unknown>;

type MockDB = {
  users: UserRecord[];
  profiles: Row[];
  vehicles: Row[];
  posts: Row[];
  post_media: Row[];
  reactions: Row[];
  follows: Row[];
  saved_posts: Row[];
  forum_categories: Row[];
  forum_threads: Row[];
  forum_replies: Row[];
  events: Row[];
  event_attendees: Row[];
};

function createSeedDB(): MockDB {
  const now = Date.now();
  const hoursAgo = (h: number) => new Date(now - h * 3600 * 1000).toISOString();
  const daysFromNow = (d: number, hour = 10) => {
    const dt = new Date(now + d * 86400 * 1000);
    dt.setUTCHours(hour, 0, 0, 0);
    return dt.toISOString();
  };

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
      { id: "m1", post_id: p1, kind: "image", storage_key: "demo/golf-gti.svg", width: 800, height: 1000, duration_s: null, position: 0 },
      { id: "m2", post_id: p2, kind: "image", storage_key: "demo/rs3-8y.svg", width: 800, height: 1000, duration_s: null, position: 0 },
      { id: "m3", post_id: p3, kind: "image", storage_key: "demo/abarth-595.svg", width: 800, height: 1000, duration_s: null, position: 0 },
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
        starts_at: daysFromNow(7, 19),
        ends_at: null,
        venue: "Lungomare Imperatore Augusto",
        city: "Bari",
        lat: 41.1281,
        lng: 16.8719,
        is_official: true,
        created_by: u1,
        created_at: hoursAgo(100),
      },
      {
        id: e2,
        slug: "coffee-cars-salento",
        title: "Cars & Coffee Salento",
        description: "Ritrovo mattutino aperto a tutti gli appassionati.",
        starts_at: daysFromNow(18, 9),
        ends_at: null,
        venue: "Piazza Mazzini",
        city: "Lecce",
        lat: 40.3529,
        lng: 18.1743,
        is_official: false,
        created_by: u2,
        created_at: hoursAgo(80),
      },
    ],
    event_attendees: [
      { event_id: e1, user_id: u1, created_at: hoursAgo(50) },
      { event_id: e1, user_id: u2, created_at: hoursAgo(40) },
    ],
  };
}

const globalForDb = globalThis as unknown as { __inoxMockDb?: MockDB };

function getDB(): MockDB {
  if (!globalForDb.__inoxMockDb) {
    globalForDb.__inoxMockDb = createSeedDB();
  }
  return globalForDb.__inoxMockDb;
}

const PRIMARY_KEYS: Record<string, string[]> = {
  reactions: ["post_id", "user_id"],
  follows: ["follower_id", "following_id"],
  saved_posts: ["user_id", "post_id"],
  event_attendees: ["event_id", "user_id"],
};

function enrichRow(table: string, row: Row, selectStr: string, db: MockDB): Row {
  const result: Row = { ...row };
  if (table === "posts") {
    if (selectStr.includes("author:")) {
      result.author = db.profiles.find((p) => p.id === row.author_id) ?? null;
    }
    if (selectStr.includes("vehicle:")) {
      result.vehicle = row.vehicle_id
        ? db.vehicles.find((v) => v.id === row.vehicle_id) ?? null
        : null;
    }
    if (selectStr.includes("media:")) {
      result.media = db.post_media.filter((m) => m.post_id === row.id);
    }
  } else if (table === "forum_threads") {
    if (selectStr.includes("category:")) {
      result.category = db.forum_categories.find((c) => c.id === row.category_id) ?? null;
    }
    if (selectStr.includes("author:")) {
      result.author = db.profiles.find((p) => p.id === row.author_id) ?? null;
    }
    if (selectStr.includes("replies:")) {
      const count = db.forum_replies.filter(
        (r) => r.thread_id === row.id && (r.deleted_at === null || r.deleted_at === undefined),
      ).length;
      result.replies = [{ count }];
    }
  } else if (table === "forum_replies") {
    if (selectStr.includes("author:")) {
      result.author = db.profiles.find((p) => p.id === row.author_id) ?? null;
    }
  }
  return result;
}

function getTableRows(table: string, db: MockDB): Row[] {
  if (table === "post_reaction_counts") {
    const map = new Map<string, { post_id: unknown; emoji: unknown; total: number }>();
    for (const r of db.reactions) {
      const key = `${String(r.post_id)}::${String(r.emoji)}`;
      const existing = map.get(key);
      if (existing) existing.total += 1;
      else map.set(key, { post_id: r.post_id, emoji: r.emoji, total: 1 });
    }
    return Array.from(map.values());
  }
  return (db[table as keyof MockDB] as Row[]) ?? [];
}

function parseOrFilters(expr: string, row: Row): boolean {
  // Supports PostgREST `col.ilike.%term%,col2.ilike.%term%`
  const parts = expr.split(",");
  return parts.some((part) => {
    const [col, op, rawVal] = part.split(".");
    if (!col || !op || rawVal === undefined) return false;
    const cell = String(row[col] ?? "").toLowerCase();
    if (op === "ilike") {
      const pattern = rawVal.replace(/^%|%$/g, "").toLowerCase();
      return cell.includes(pattern);
    }
    if (op === "eq") {
      return cell === rawVal.toLowerCase();
    }
    return false;
  });
}

class MockQueryBuilder {
  private db: MockDB;
  private table: string;
  private mode: "select" | "insert" | "upsert" | "update" | "delete" = "select";
  private selectStr = "*";
  private countExact = false;
  private headOnly = false;
  private filters: ((row: Row) => boolean)[] = [];
  private orderBy: { col: string; ascending: boolean } | null = null;
  private limitNum: number | null = null;
  private singleMode: "none" | "single" | "maybe" = "none";
  private payload: Row | Row[] | null = null;

  constructor(db: MockDB, table: string) {
    this.db = db;
    this.table = table;
  }

  select(columns = "*", opts?: { count?: "exact"; head?: boolean }) {
    this.selectStr = columns;
    if (opts?.count === "exact") this.countExact = true;
    if (opts?.head) this.headOnly = true;
    return this;
  }

  insert(rows: Row | Row[]) {
    this.mode = "insert";
    this.payload = rows;
    return this;
  }

  upsert(rows: Row | Row[]) {
    this.mode = "upsert";
    this.payload = rows;
    return this;
  }

  update(patch: Row) {
    this.mode = "update";
    this.payload = patch;
    return this;
  }

  delete() {
    this.mode = "delete";
    return this;
  }

  eq(col: string, val: unknown) {
    this.filters.push((row) => String(row[col] ?? "").toLowerCase() === String(val ?? "").toLowerCase() && (typeof row[col] === "number" ? row[col] === val : String(row[col]) === String(val)));
    return this;
  }

  in(col: string, vals: unknown[]) {
    const set = new Set(vals.map((v) => String(v)));
    this.filters.push((row) => set.has(String(row[col])));
    return this;
  }

  is(col: string, val: unknown) {
    this.filters.push((row) => (val === null ? row[col] === null || row[col] === undefined : row[col] === val));
    return this;
  }

  gte(col: string, val: unknown) {
    this.filters.push((row) => String(row[col] ?? "") >= String(val ?? ""));
    return this;
  }

  or(expr: string) {
    this.filters.push((row) => parseOrFilters(expr, row));
    return this;
  }

  match(obj: Record<string, unknown>) {
    for (const [k, v] of Object.entries(obj)) {
      this.filters.push((row) => row[k] === v);
    }
    return this;
  }

  order(col: string, opts?: { ascending?: boolean }) {
    this.orderBy = { col, ascending: opts?.ascending ?? true };
    return this;
  }

  limit(n: number) {
    this.limitNum = n;
    return this;
  }

  single() {
    this.singleMode = "single";
    return this;
  }

  maybeSingle() {
    this.singleMode = "maybe";
    return this;
  }

  private execute(): { data: unknown; error: { message: string } | null; count?: number } {
    const rows = getTableRows(this.table, this.db);

    if (this.mode === "insert") {
      const items = Array.isArray(this.payload) ? this.payload : [this.payload ?? {}];
      const inserted = items.map((item) => {
        const record: Row = {
          id: item.id ?? crypto.randomUUID(),
          created_at: item.created_at ?? new Date().toISOString(),
          deleted_at: null,
          ...item,
        };
        if (this.table === "forum_threads") {
          record.is_locked = record.is_locked ?? false;
          record.last_activity_at = record.last_activity_at ?? record.created_at;
        }
        if (this.table === "forum_replies") {
          const thread = this.db.forum_threads.find((t) => t.id === record.thread_id);
          if (thread) thread.last_activity_at = new Date().toISOString();
        }
        rows.push(record);
        return record;
      });
      const out = this.singleMode !== "none" ? inserted[0] ?? null : inserted;
      return { data: out, error: null };
    }

    if (this.mode === "upsert") {
      const items = Array.isArray(this.payload) ? this.payload : [this.payload ?? {}];
      const keys = PRIMARY_KEYS[this.table] ?? ["id"];
      const saved: Row[] = [];
      for (const item of items) {
        const idx = rows.findIndex((existing) => keys.every((k) => existing[k] === item[k]));
        const record: Row = { created_at: new Date().toISOString(), ...item };
        if (idx >= 0) {
          rows[idx] = { ...rows[idx], ...record };
          saved.push(rows[idx]);
        } else {
          rows.push(record);
          saved.push(record);
        }
      }
      return { data: this.singleMode !== "none" ? saved[0] ?? null : saved, error: null };
    }

    if (this.mode === "update") {
      const patch = (this.payload as Row) ?? {};
      const updated: Row[] = [];
      for (let i = 0; i < rows.length; i++) {
        if (this.filters.every((fn) => fn(rows[i]))) {
          rows[i] = { ...rows[i], ...patch };
          updated.push(rows[i]);
        }
      }
      return { data: this.singleMode !== "none" ? updated[0] ?? null : updated, error: null };
    }

    if (this.mode === "delete") {
      const remaining: Row[] = [];
      const deleted: Row[] = [];
      for (const r of rows) {
        if (this.filters.every((fn) => fn(r))) deleted.push(r);
        else remaining.push(r);
      }
      if (this.table in this.db) {
        (this.db[this.table as keyof MockDB] as Row[]) = remaining;
      }
      return { data: deleted, error: null };
    }

    // SELECT
    let matched = rows.filter((r) => this.filters.every((fn) => fn(r)));
    const totalCount = matched.length;

    if (this.orderBy) {
      const { col, ascending } = this.orderBy;
      matched = [...matched].sort((a, b) => {
        const av = a[col];
        const bv = b[col];
        if (av === bv) return 0;
        if (av === null || av === undefined) return 1;
        if (bv === null || bv === undefined) return -1;
        const cmp = av < bv ? -1 : 1;
        return ascending ? cmp : -cmp;
      });
    }

    if (this.limitNum !== null) {
      matched = matched.slice(0, this.limitNum);
    }

    if (this.headOnly) {
      return { data: null, error: null, count: this.countExact ? totalCount : undefined };
    }

    const enriched = matched.map((r) => enrichRow(this.table, r, this.selectStr, this.db));

    if (this.singleMode === "single") {
      return {
        data: enriched[0] ?? null,
        error: enriched[0] ? null : { message: "Row not found" },
        count: this.countExact ? totalCount : undefined,
      };
    }

    if (this.singleMode === "maybe") {
      return {
        data: enriched[0] ?? null,
        error: null,
        count: this.countExact ? totalCount : undefined,
      };
    }

    return {
      data: enriched,
      error: null,
      count: this.countExact ? totalCount : undefined,
    };
  }

  then<TResult1 = { data: unknown; error: { message: string } | null; count?: number }, TResult2 = never>(
    onfulfilled?: ((value: { data: unknown; error: { message: string } | null; count?: number }) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): Promise<TResult1 | TResult2> {
    return Promise.resolve(this.execute()).then(onfulfilled, onrejected);
  }
}

export function createMockSupabaseClient(cookies: CookieAdapter): SupabaseClient {
  const db = getDB();

  const auth = {
    async getUser(): Promise<{ data: { user: User | null }; error: null }> {
      const userId = cookies.get(MOCK_COOKIE_NAME);
      if (!userId) return { data: { user: null }, error: null };
      const u = db.users.find((x) => x.id === userId);
      if (!u) return { data: { user: null }, error: null };
      return {
        data: {
          user: {
            id: u.id,
            email: u.email,
            app_metadata: {},
            user_metadata: {},
            aud: "authenticated",
            created_at: new Date().toISOString(),
          } as User,
        },
        error: null,
      };
    },

    async signInWithPassword(creds: { email: string; password: string }) {
      const email = creds.email.trim().toLowerCase();
      const found = db.users.find(
        (u) => u.email.toLowerCase() === email && u.password === creds.password,
      );
      if (!found) {
        return { data: { user: null, session: null }, error: { message: "Invalid credentials" } };
      }
      cookies.set(MOCK_COOKIE_NAME, found.id, { path: "/", httpOnly: true, sameSite: "lax" });
      return {
        data: {
          user: { id: found.id, email: found.email } as User,
          session: { access_token: "mock-token" },
        },
        error: null,
      };
    },

    async signUp(opts: {
      email: string;
      password: string;
      options?: { data?: { username?: string; display_name?: string } };
    }) {
      const email = opts.email.trim().toLowerCase();
      if (db.users.some((u) => u.email.toLowerCase() === email)) {
        return { data: { user: null, session: null }, error: { message: "User already exists" } };
      }
      const id = crypto.randomUUID();
      const username = (opts.options?.data?.username ?? email.split("@")[0]).toLowerCase();
      const displayName = opts.options?.data?.display_name || username;

      db.users.push({ id, email, password: opts.password });
      db.profiles.push({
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
      });
      cookies.set(MOCK_COOKIE_NAME, id, { path: "/", httpOnly: true, sameSite: "lax" });
      return {
        data: { user: { id, email } as User, session: { access_token: "mock-token" } },
        error: null,
      };
    },

    async signOut() {
      cookies.set(MOCK_COOKIE_NAME, "", { path: "/", maxAge: 0 });
      return { error: null };
    },

    async exchangeCodeForSession(_code: string) {
      return { data: { session: null }, error: null };
    },
  };

  return {
    auth,
    from: (table: string) => new MockQueryBuilder(db, table),
  } as unknown as SupabaseClient;
}
