import { createServerClient } from "@supabase/ssr";
import { cookies, headers } from "next/headers";
import { createMockSupabaseClient, hasRealSupabaseConfig } from "./mock";

export async function createClient() {
  const cookieStore = await cookies();

  if (!hasRealSupabaseConfig()) {
    let isHttps = false;
    try {
      const hdrs = await headers();
      isHttps = hdrs.get("x-forwarded-proto") === "https";
    } catch {
      isHttps = false;
    }

    return createMockSupabaseClient({
      get: (name) => cookieStore.get(name)?.value,
      set: (name, value, options) => {
        try {
          cookieStore.set(name, value, {
            ...options,
            ...(isHttps ? { sameSite: "none" as const, secure: true } : {}),
          });
        } catch {
          // Chiamato da un Server Component: la sessione la rinnova il middleware.
        }
      },
    });
  }

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
          } catch {
            // Chiamato da un Server Component: la sessione la rinnova il middleware.
          }
        },
      },
    },
  );
}

export async function getCurrentUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return { supabase, user: data.user };
}
