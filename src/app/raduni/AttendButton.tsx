"use client";

import { useRouter } from "next/navigation";
import { toggleAttendance } from "@/lib/store";

export function AttendButton(props: { eventId: string; attending: boolean; loggedIn: boolean }) {
  const router = useRouter();

  return (
    <button
      type="button"
      className={props.attending ? "btn btn-ghost" : "btn btn-primary"}
      style={{ flex: 1 }}
      aria-pressed={props.attending}
      onClick={() => {
        if (!props.loggedIn) {
          router.push("/login?next=/raduni");
          return;
        }
        toggleAttendance(props.eventId, !props.attending);
      }}
    >
      {props.attending ? "Partecipi" : "Partecipo"}
    </button>
  );
}
