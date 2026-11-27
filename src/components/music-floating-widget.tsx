"use client";

import { useMusic } from "@/components/music-context";
import { ReactMusicPlayer } from "@/components/react-music-player";
import { Icon } from "@/components/icon";
import { playSwitch } from "@/lib/sound-fx";
import { usePathname } from "next/navigation";
import Image from "next/image";
import "./music-floating-widget.css";

export function MusicFloatingWidget() {
  const {
    isPlaying,
    currentTrack,
    togglePlay,
    isExpanded,
    setIsExpanded,
    hasStarted,
  } = useMusic();

  const pathname = usePathname();

  // If already on the dedicated /music page, full player is already there
  const isMusicPage = pathname === "/music";
  if (isMusicPage) return null;

  return (
    <aside className="aesthetic-floating-container" aria-label="YouTube Music Player Widget">
      {isExpanded ? (
        <div className="aesthetic-floating-expanded">
          <ReactMusicPlayer
            isWidgetMode={true}
            onMinimize={() => setIsExpanded(false)}
          />
        </div>
      ) : (
        <div className={`aesthetic-floating-pill ${isPlaying ? "playing" : ""}`}>
          {/* Circular Thumbnail Avatar with Glow */}
          <button
            type="button"
            className="aesthetic-pill-avatar-btn"
            onClick={() => {
              playSwitch();
              setIsExpanded(true);
            }}
            aria-label="Expand player"
            title="Expand Music Player"
          >
            <div className={`aesthetic-pill-circle-img ${isPlaying ? "spinning" : ""}`}>
              <Image
                src={currentTrack.thumbnail || "/media/cat-wallpaper.webp"}
                alt=""
                width={38}
                height={38}
                unoptimized
              />
            </div>
          </button>

          {/* Song Info to Expand */}
          <button
            type="button"
            className="aesthetic-pill-info"
            onClick={() => {
              playSwitch();
              setIsExpanded(true);
            }}
            aria-label="Expand player"
          >
            <span className="pill-status-label">
              {isPlaying ? "NOW PLAYING" : hasStarted ? "PAUSED" : "PLAYLIST"}
            </span>
            <span className="pill-title-label" title={currentTrack.title}>
              {currentTrack.title}
            </span>
          </button>

          {/* Mini Glowing Yellow Play / Pause Pill */}
          <button
            type="button"
            className={`aesthetic-pill-play-btn ${isPlaying ? "playing" : ""}`}
            onClick={() => {
              playSwitch();
              togglePlay();
            }}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <span className="pill-pause-bars" aria-hidden="true">
                <i /><i />
              </span>
            ) : (
              <span className="pill-play-triangle" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 4l15 8-15 8z" />
                </svg>
              </span>
            )}
          </button>

          {/* Expand Arrow */}
          <button
            type="button"
            className="aesthetic-pill-expand-arrow"
            onClick={() => {
              playSwitch();
              setIsExpanded(true);
            }}
            aria-label="Expand player card"
            title="Expand Player"
          >
            <Icon name="arrow-up-right" />
          </button>
        </div>
      )}
    </aside>
  );
}
