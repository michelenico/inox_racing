import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  return {
    // Keep dev and prod build directories separate so `next build` never leaves
    // stale artifacts that break `next dev` on container restart.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    output: "standalone",
    // Le immagini arrivano già ridimensionate dal client e sono servite da R2:
    // niente ottimizzazione lato Vercel, che avrebbe un costo per immagine.
    images: { unoptimized: true },
    experimental: {
      serverActions: {
        bodySizeLimit: "1mb",
        allowedOrigins: ["*.run.app", "localhost:3000", "127.0.0.1:3000"],
      },
    },
  };
}
