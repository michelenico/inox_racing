"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { QUICK_REACTIONS } from "@/lib/media";
import { setReaction, toggleSave } from "@/lib/store";
import { IconBookmark, IconPlus, IconSmile } from "./Icons";

// Il selettore completo pesa: si scarica solo quando qualcuno tocca "+".
const EmojiPicker = dynamic(() => import("emoji-picker-react"), { ssr: false });

type Count = { emoji: string; total: number };

export function Reactions(props: {
  postId: string;
  myReaction: string | null;
  counts: Count[];
  saved: boolean;
  loggedIn: boolean;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [fullPicker, setFullPicker] = useState(false);

  const total = props.counts.reduce((n, c) => n + c.total, 0);
  const top = props.counts.slice(0, 3).map((c) => c.emoji).join("");

  function requireLogin() {
    if (!props.loggedIn) {
      router.push("/login");
      return true;
    }
    return false;
  }

  function react(emoji: string) {
    if (requireLogin()) return;
    // Toccare di nuovo la stessa emoji toglie la reazione, come su Instagram.
    const next = props.myReaction === emoji ? null : emoji;
    setOpen(false);
    setFullPicker(false);
    setReaction(props.postId, next);
  }

  function save() {
    if (requireLogin()) return;
    toggleSave(props.postId, !props.saved);
  }

  return (
    <>
      {open && (
        <div className="react-picker glass" role="group" aria-label="Reagisci con una emoji">
          {QUICK_REACTIONS.map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => react(e)}
              aria-pressed={props.myReaction === e}
              aria-label={`Reagisci con ${e}`}
            >
              {e}
            </button>
          ))}
          <button
            type="button"
            className="more"
            onClick={() => setFullPicker(true)}
            aria-label="Tutte le emoji"
          >
            <IconPlus size={20} />
          </button>
        </div>
      )}

      <div className="react-bar glass">
        <button
          type="button"
          className="react-btn"
          aria-expanded={open}
          aria-pressed={!!props.myReaction}
          onClick={() => (requireLogin() ? null : setOpen((o) => !o))}
        >
          {props.myReaction ? <span className="mine" aria-hidden="true">{props.myReaction}</span> : <IconSmile />}
          {props.myReaction ? "La tua reazione" : "Reagisci"}
        </button>
        {total > 0 ? (
          <button type="button" className="react-summary" aria-label={`${total} reazioni`}>
            <span className="emojis" aria-hidden="true">{top}</span>
            <span className="count">{total}</span>
          </button>
        ) : (
          <span style={{ marginRight: "auto" }} />
        )}
        <button
          type="button"
          className="save-btn"
          aria-label={props.saved ? "Rimuovi dai salvati" : "Salva"}
          aria-pressed={props.saved}
          onClick={save}
        >
          <IconBookmark />
        </button>
      </div>

      {fullPicker && (
        <>
          <button type="button" className="emoji-backdrop" aria-label="Chiudi" onClick={() => setFullPicker(false)} />
          <div className="emoji-sheet">
            <EmojiPicker
              theme={"dark" as never}
              width="100%"
              height={420}
              searchPlaceHolder="Cerca emoji"
              previewConfig={{ showPreview: false }}
              onEmojiClick={(data) => react(data.emoji)}
            />
          </div>
        </>
      )}
    </>
  );
}
