import { GarageView } from "@/components/GarageView";

const SEED_USERNAMES = ["marco_r", "luca_rs3", "giulia_595"];

export function generateStaticParams() {
  return SEED_USERNAMES.map((username) => ({ username }));
}

export default async function GaragePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  return <GarageView username={username} />;
}
