"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/icon";
import { useMusic } from "@/components/music-context";
import { playSwitch, playKnobTick, playKeyClick } from "@/lib/sound-fx";
import "./react-music-player.css";

function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds <= 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function ReactMusicPlayer({
  isWidgetMode = false,
  onMinimize,
}: {
  isWidgetMode?: boolean;
  onMinimize?: () => void;
}) {
  const {
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    isShuffle,
    currentTrack,
    playlistVideos,
    playlistIndex,
    isPlaylistOpen,
    togglePlay,
    nextTrack,
    prevTrack,
    playTrackAt,
    seekTo,
    setVolume,
    toggleMute,
    toggleShuffle,
    loadPlaylist,
    setIsPlaylistOpen,
  } = useMusic();

  const [isLiked, setIsLiked] = useState(false);
  const [showVolumePopup, setShowVolumePopup] = useState(false);
  const [customUrl, setCustomUrl] = useState("");
  const [showUrlInput, setShowUrlInput] = useState(false);

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleCustomPlaylistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customUrl.trim()) {
      playSwitch();
      loadPlaylist(customUrl.trim());
      setCustomUrl("");
      setShowUrlInput(false);
    }
  };

  return (
    <div className={`aesthetic-player-outer ${isWidgetMode ? "widget-mode" : ""}`}>
      {/* Top Header Row on Peach Stage */}
      <div className="aesthetic-outer-header">
        <div className="aesthetic-track-counter">
          <span className={`aesthetic-live-dot ${isPlaying ? "live" : ""}`} />
          <span>
            {playlistVideos.length > 0
              ? `TRACK ${playlistIndex + 1} / ${playlistVideos.length}`
              : "YOUTUBE MUSIC"}
          </span>
        </div>

        <div className="aesthetic-outer-actions">
          <button
            type="button"
            className={`aesthetic-pill-btn ${isPlaylistOpen ? "active" : ""}`}
            onClick={() => {
              playSwitch();
              setIsPlaylistOpen(!isPlaylistOpen);
            }}
            aria-label="Toggle tracklist"
            title="Playlist Drawer"
          >
            <span>LIST</span>
            <Icon name="list" />
          </button>

          {isWidgetMode && onMinimize && (
            <button
              type="button"
              className="aesthetic-pill-btn minimize"
              onClick={() => {
                playSwitch();
                onMinimize();
              }}
              aria-label="Minimize player"
              title="Minimize"
            >
              <Icon name="minus" />
            </button>
          )}
        </div>
      </div>

      {/* Floating Inner Cream Card */}
      <div className="aesthetic-player-inner">
        {/* Circular Artwork with Ethereal Warm Glow */}
        <div className="aesthetic-circle-stage">
          <div className="aesthetic-art-halo" />
          <div className={`aesthetic-circle-art ${isPlaying ? "spinning" : ""}`}>
            <Image
              src={currentTrack.thumbnail || "/media/cat-wallpaper.webp"}
              alt={currentTrack.title}
              width={160}
              height={160}
              className="circle-art-img"
              priority
              unoptimized
            />
          </div>
        </div>

        {/* Track Title and Artist */}
        <div className="aesthetic-track-meta">
          <h3 className="aesthetic-title" title={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="aesthetic-artist">{currentTrack.artist}</p>
        </div>

        {/* Secondary Icons Row: Shuffle, Heart, Volume */}
        <div className="aesthetic-actions-row">
          <button
            type="button"
            className={`aesthetic-icon-btn ${isShuffle ? "active" : ""}`}
            onClick={() => {
              playSwitch();
              toggleShuffle();
            }}
            aria-label={isShuffle ? "Shuffle on" : "Shuffle off"}
            title="Shuffle"
          >
            {/* Minimalist Shuffle Icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 3 21 3 21 8" />
              <line x1="4" y1="20" x2="21" y2="3" />
              <polyline points="21 16 21 21 16 21" />
              <line x1="15" y1="15" x2="21" y2="21" />
              <line x1="4" y1="4" x2="9" y2="9" />
            </svg>
          </button>

          <button
            type="button"
            className={`aesthetic-icon-btn heart-btn ${isLiked ? "liked" : ""}`}
            onClick={() => {
              playSwitch();
              setIsLiked(!isLiked);
            }}
            aria-label={isLiked ? "Unlike song" : "Like song"}
            title={isLiked ? "Liked" : "Like"}
          >
            {/* Heart Icon */}
            <svg width="19" height="19" viewBox="0 0 24 24" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>

          <div className="aesthetic-volume-anchor">
            <button
              type="button"
              className={`aesthetic-icon-btn ${isMuted ? "muted" : ""}`}
              onClick={() => {
                playSwitch();
                setShowVolumePopup(!showVolumePopup);
              }}
              aria-label="Volume settings"
              title="Volume"
            >
              <Icon name={isMuted ? "volume-x" : "volume"} />
            </button>

            {/* Quick Volume Slider Popover */}
            {showVolumePopup && (
              <div className="aesthetic-volume-popover">
                <button
                  type="button"
                  className="popover-mute-btn"
                  onClick={() => {
                    playSwitch();
                    toggleMute();
                  }}
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  <Icon name={isMuted ? "volume-x" : "volume"} />
                </button>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => {
                    playKnobTick();
                    setVolume(Number(e.target.value));
                  }}
                  className="popover-vol-slider"
                  aria-label="Volume slider"
                />
                <span className="popover-vol-label">{isMuted ? "0%" : `${volume}%`}</span>
              </div>
            )}
          </div>
        </div>

        {/* Timeline & Scrubber with Peach Playhead */}
        <div className="aesthetic-scrubber-block">
          <div className="aesthetic-timeline-track">
            <div
              className="aesthetic-timeline-fill"
              style={{ width: `${progressPercent}%` }}
            />
            <div
              className="aesthetic-timeline-thumb"
              style={{ left: `${progressPercent}%` }}
            />
            <input
              type="range"
              min="0"
              max={duration > 0 ? duration : 100}
              value={currentTime}
              onChange={(e) => {
                playKnobTick();
                seekTo(Number(e.target.value));
              }}
              className="aesthetic-timeline-input"
              aria-label="Seek track position"
            />
          </div>

          <div className="aesthetic-time-labels">
            <span>{formatTime(currentTime)}</span>
            <span>{duration > 0 ? formatTime(duration) : "0:00"}</span>
          </div>
        </div>

        {/* Playback Controls Row: Prev, Glowing Lime-Yellow Play Button, Next */}
        <div className="aesthetic-controls-row">
          <button
            type="button"
            className="aesthetic-nav-btn prev"
            onClick={() => {
              playSwitch();
              prevTrack();
            }}
            aria-label="Previous track"
            title="Previous Track"
          >
            <Icon name="skip-back" />
          </button>

          {/* Central Glowing Yellow Play / Pause Pill (Exact Match to Screenshot) */}
          <button
            type="button"
            className={`aesthetic-play-btn ${isPlaying ? "playing" : ""}`}
            onClick={() => {
              playSwitch();
              togglePlay();
            }}
            aria-label={isPlaying ? "Pause music" : "Play music"}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <span className="pause-bars-icon" aria-hidden="true">
                <i /><i />
              </span>
            ) : (
              <span className="play-triangle-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 4l15 8-15 8z" />
                </svg>
              </span>
            )}
          </button>

          <button
            type="button"
            className="aesthetic-nav-btn next"
            onClick={() => {
              playSwitch();
              nextTrack();
            }}
            aria-label="Next track"
            title="Next Track"
          >
            <Icon name="skip-forward" />
          </button>
        </div>
      </div>

      {/* Slide-Up Playlist Drawer */}
      {isPlaylistOpen && (
        <div className="aesthetic-playlist-drawer">
          <div className="aesthetic-drawer-header">
            <h4>PLAYLIST QUEUE ({playlistVideos.length})</h4>
            <button
              type="button"
              className="aesthetic-drawer-close"
              onClick={() => {
                playSwitch();
                setIsPlaylistOpen(false);
              }}
              aria-label="Close tracklist"
            >
              <Icon name="close" />
            </button>
          </div>

          <div className="aesthetic-drawer-list">
            {playlistVideos.map((videoId, idx) => {
              const isCurrent = idx === playlistIndex;
              return (
                <button
                  type="button"
                  key={`${videoId}-${idx}`}
                  className={`aesthetic-drawer-item ${isCurrent ? "current" : ""}`}
                  onClick={() => {
                    playSwitch();
                    playTrackAt(idx);
                  }}
                  aria-current={isCurrent ? "true" : undefined}
                >
                  <span className="aesthetic-drawer-idx">
                    {isCurrent && isPlaying ? (
                      <span className="aesthetic-mini-eq">
                        <i /><i /><i />
                      </span>
                    ) : (
                      String(idx + 1).padStart(2, "0")
                    )}
                  </span>
                  <div className="aesthetic-drawer-meta">
                    <span className="aesthetic-item-title">
                      {isCurrent ? currentTrack.title : `Track ${idx + 1}`}
                    </span>
                    <span className="aesthetic-item-artist">
                      {isCurrent ? currentTrack.artist : `ID: ${videoId}`}
                    </span>
                  </div>
                  <div className="aesthetic-item-thumb">
                    <img
                      src={`https://img.youtube.com/vi/${videoId}/default.jpg`}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Load Custom YouTube Playlist Footer */}
          <div className="aesthetic-drawer-footer">
            {showUrlInput ? (
              <form onSubmit={handleCustomPlaylistSubmit} className="aesthetic-load-form">
                <input
                  type="text"
                  placeholder="Paste YouTube playlist URL or ID..."
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  onKeyDown={() => playKeyClick()}
                  className="aesthetic-load-input"
                  autoFocus
                />
                <button type="submit" className="aesthetic-load-submit">
                  LOAD
                </button>
                <button
                  type="button"
                  onClick={() => setShowUrlInput(false)}
                  className="aesthetic-load-cancel"
                >
                  ✕
                </button>
              </form>
            ) : (
              <button
                type="button"
                className="aesthetic-load-toggle"
                onClick={() => {
                  playSwitch();
                  setShowUrlInput(true);
                }}
              >
                + LOAD DIFFERENT PLAYLIST
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
