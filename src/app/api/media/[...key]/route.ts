import { NextResponse } from "next/server";
import { mediaStore } from "@/lib/media-store";

const DEMO_CARDS: Record<string, { title: string; subtitle: string; accent: string }> = {
  "demo/golf-gti.svg": {
    title: "GOLF 8 GTI CLUBSPORT",
    subtitle: "Scarico completo Inox Racing · Bari",
    accent: "#c8001e",
  },
  "demo/rs3-8y.svg": {
    title: "AUDI RS3 8Y",
    subtitle: "Terminale valvolare Inox · Lecce",
    accent: "#d92b3a",
  },
  "demo/abarth-595.svg": {
    title: "ABARTH 595 COMPETIZIONE",
    subtitle: "Centrale libero Inox · Taranto",
    accent: "#b5001b",
  },
};

function renderDemoSvg(key: string) {
  const card = DEMO_CARDS[key] ?? {
    title: "INOX RACING PUGLIA",
    subtitle: "Community",
    accent: "#c8001e",
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1a1c20"/>
      <stop offset="55%" stop-color="#121417"/>
      <stop offset="100%" stop-color="#0b0c0e"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="42%" r="55%">
      <stop offset="0%" stop-color="${card.accent}" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="${card.accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#bg)"/>
  <rect width="800" height="1000" fill="url(#glow)"/>
  <g opacity="0.08" stroke="#ffffff" stroke-width="2">
    <line x1="0" y1="200" x2="800" y2="200"/>
    <line x1="0" y1="400" x2="800" y2="400"/>
    <line x1="0" y1="600" x2="800" y2="600"/>
    <line x1="0" y1="800" x2="800" y2="800"/>
  </g>
  <path d="M130 560 C175 470, 260 430, 410 430 C540 430, 625 468, 675 555 L705 570 C715 576, 718 595, 700 605 L120 605 C104 600, 108 575, 130 560 Z" fill="#23262d" stroke="rgba(255,255,255,0.16)" stroke-width="3"/>
  <circle cx="245" cy="605" r="56" fill="#0f1012" stroke="rgba(255,255,255,0.28)" stroke-width="6"/>
  <circle cx="245" cy="605" r="24" fill="#2a2d34"/>
  <circle cx="570" cy="605" r="56" fill="#0f1012" stroke="rgba(255,255,255,0.28)" stroke-width="6"/>
  <circle cx="570" cy="605" r="24" fill="#2a2d34"/>
  <rect x="64" y="695" width="72" height="5" rx="2.5" fill="${card.accent}"/>
  <text x="64" y="748" fill="#f4f5f6" font-family="system-ui, -apple-system, sans-serif" font-size="38" font-weight="700" letter-spacing="1.5">${card.title}</text>
  <text x="64" y="790" fill="#b4b9bf" font-family="system-ui, -apple-system, sans-serif" font-size="22">${card.subtitle}</text>
</svg>`;
}

export async function GET(_req: Request, context: { params: Promise<{ key: string[] }> }) {
  const { key: segments } = await context.params;
  const key = segments.join("/");
  const stored = mediaStore.get(key);
  if (stored) {
    return new NextResponse(new Uint8Array(stored.body), {
      headers: {
        "Content-Type": stored.contentType,
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  if (key.startsWith("demo/")) {
    return new NextResponse(renderDemoSvg(key), {
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  return NextResponse.json({ error: "Media non trovato" }, { status: 404 });
}
