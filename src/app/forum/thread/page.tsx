"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ThreadView } from "@/components/ThreadView";

function ThreadContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") ?? "";
  return <ThreadView id={id} />;
}

export default function ForumThreadQueryPage() {
  return (
    <Suspense fallback={<main className="screen" />}>
      <ThreadContent />
    </Suspense>
  );
}
