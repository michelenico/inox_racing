import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { hasR2Config, presignUpload } from "@/lib/r2";
import { mediaStore } from "@/lib/media-store";

const IMAGE_TYPES = ["image/jpeg", "image/webp"];
const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // il client comprime a ~2048 px, quindi ne avanza

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NextResponse.json({ error: "Accedi per caricare file" }, { status: 401 });

  const { contentType, size } = (await request.json()) as { contentType?: string; size?: number };
  if (!contentType || !IMAGE_TYPES.includes(contentType))
    return NextResponse.json({ error: "Formato non supportato" }, { status: 400 });
  if (!size || size > MAX_IMAGE_BYTES)
    return NextResponse.json({ error: "Il file è troppo pesante" }, { status: 400 });

  const ext = contentType === "image/webp" ? "webp" : "jpg";
  const key = `posts/${data.user.id}/${crypto.randomUUID()}.${ext}`;

  if (hasR2Config()) {
    const url = await presignUpload(key, contentType, size);
    return NextResponse.json({ url, key });
  }

  return NextResponse.json({
    url: `/api/upload?key=${encodeURIComponent(key)}`,
    key,
  });
}

export async function PUT(request: Request) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return NextResponse.json({ error: "Non autorizzato" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const key = searchParams.get("key");
  if (!key || !key.startsWith(`posts/${data.user.id}/`)) {
    return NextResponse.json({ error: "Chiave non valida" }, { status: 400 });
  }

  const contentType = request.headers.get("content-type") || "image/jpeg";
  const body = Buffer.from(await request.arrayBuffer());
  if (body.length > MAX_IMAGE_BYTES) {
    return NextResponse.json({ error: "File troppo grande" }, { status: 400 });
  }

  mediaStore.set(key, { body, contentType });
  return NextResponse.json({ ok: true });
}
