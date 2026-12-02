import { ThreadView } from "@/components/ThreadView";

const SEED_THREAD_IDS = [
  "cccccccc-cccc-4ccc-8ccc-ccccccccccc1",
  "cccccccc-cccc-4ccc-8ccc-ccccccccccc2",
];

export function generateStaticParams() {
  return SEED_THREAD_IDS.map((id) => ({ id }));
}

export default async function ThreadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ThreadView id={id} />;
}
