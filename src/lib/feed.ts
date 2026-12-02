export type FeedPost = {
  id: string;
  caption: string | null;
  city: string | null;
  created_at: string;
  author: {
    id: string;
    username: string;
    display_name: string;
    avatar_key: string | null;
    is_verified_customer: boolean;
  };
  vehicle: { make: string; model: string } | null;
  media: { storage_key: string; kind: "image" | "video"; position: number }[];
  reactions: { emoji: string; total: number }[];
  myReaction: string | null;
  saved: boolean;
  following: boolean;
};
