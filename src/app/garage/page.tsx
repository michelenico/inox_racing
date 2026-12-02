"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { GarageView } from "@/components/GarageView";

function GarageContent() {
  const searchParams = useSearchParams();
  const username = searchParams.get("u") ?? "";
  return <GarageView username={username} />;
}

export default function GarageQueryPage() {
  return (
    <Suspense fallback={<main className="screen" />}>
      <GarageContent />
    </Suspense>
  );
}
