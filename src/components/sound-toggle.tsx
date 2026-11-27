"use client";

import { useEffect, useState } from "react";
import { isSoundMuted, toggleSoundMuted, SOUND_TOGGLE_EVENT } from "@/lib/sound-fx";
import { Icon } from "./icon";

export function SoundToggle({ className = "" }: { className?: string }) {
  const [muted, setMuted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setMuted(isSoundMuted());

    const onToggle = (e: Event) => {
      const customEvent = e as CustomEvent<{ muted: boolean }>;
      if (customEvent.detail) {
        setMuted(customEvent.detail.muted);
      }
    };

    window.addEventListener(SOUND_TOGGLE_EVENT, onToggle);
    return () => window.removeEventListener(SOUND_TOGGLE_EVENT, onToggle);
  }, []);

  if (!mounted) return null;

  return (
    <button
      type="button"
      className={`sound-toggle-btn ${className}`}
      onClick={() => {
        const next = toggleSoundMuted();
        setMuted(next);
      }}
      aria-label={muted ? "Enable sound effects" : "Mute sound effects"}
      title={muted ? "Sound Effects: Muted (Click to enable)" : "Sound Effects: Active (Click to mute)"}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        padding: "5px 10px",
        background: muted ? "transparent" : "var(--ink)",
        color: muted ? "var(--ink)" : "var(--paper)",
        border: "1px solid var(--ink)",
        fontFamily: "var(--font-mono, monospace)",
        fontSize: "11px",
        fontWeight: 600,
        letterSpacing: "0.5px",
        cursor: "pointer",
        transition: "all 0.15s ease",
        borderRadius: "0px",
      }}
    >
      <span
        style={{
          display: "inline-block",
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: muted ? "#ef4444" : "#10b981",
        }}
        aria-hidden="true"
      />
      <span>SFX {muted ? "OFF" : "ON"}</span>
    </button>
  );
}
