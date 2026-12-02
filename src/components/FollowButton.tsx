"use client";

import { useRouter } from "next/navigation";
import { toggleFollow } from "@/lib/store";

export function FollowButton(props: {
  profileId: string;
  following: boolean;
  loggedIn: boolean;
  large?: boolean;
}) {
  const router = useRouter();

  function onClick() {
    if (!props.loggedIn) {
      router.push("/login");
      return;
    }
    toggleFollow(props.profileId, !props.following);
  }

  if (props.large) {
    return (
      <button
        type="button"
        className={props.following ? "btn btn-ghost" : "btn btn-light"}
        style={{ flex: 1 }}
        onClick={onClick}
      >
        {props.following ? "Segui già" : "Segui"}
      </button>
    );
  }
  return (
    <button type="button" className="btn-soft" onClick={onClick}>
      {props.following ? "Segui già" : "Segui"}
    </button>
  );
}
