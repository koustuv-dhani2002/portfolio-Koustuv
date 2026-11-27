"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  ReactNode,
} from "react";
import {
  USER_PLAYLIST_ID,
  extractPlaylistId,
  TrackMetadata,
} from "@/content/music";

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  nextVideo: () => void;
  previousVideo: () => void;
  playVideoAt: (index: number) => void;
  loadPlaylist: (options: { list: string; listType?: string; index?: number }) => void;
  cuePlaylist: (options: { list: string; listType?: string; index?: number }) => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getVolume: () => number;
  setVolume: (vol: number) => void;
  isMuted: () => boolean;
  mute: () => void;
  unMute: () => void;
  setShuffle: (shuffle: boolean) => void;
  setLoop: (loop: boolean) => void;
  getPlaylist: () => string[] | null;
  getPlaylistIndex: () => number;
  getVideoData: () => { video_id?: string; title?: string; author?: string };
  destroy: () => void;
}

interface YTWindow extends Window {
  YT?: {
    Player: new (
      elementId: string,
      config: {
        playerVars?: Record<string, unknown>;
        events?: {
          onReady?: (event: { target: YTPlayerInstance }) => void;
          onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
          onError?: (event: { data: number }) => void;
        };
      },
    ) => YTPlayerInstance;
    PlayerState?: {
      ENDED: number;
      PLAYING: number;
      PAUSED: number;
      BUFFERING: number;
      CUED: number;
    };
  };
  onYouTubeIframeAPIReady?: () => void;
}

interface MusicContextType {
  playlistId: string;
  isPlaying: boolean;
  isReady: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  isShuffle: boolean;
  isRepeat: boolean;
  currentTrack: TrackMetadata;
  playlistVideos: string[];
  playlistIndex: number;
  isExpanded: boolean;
  isPlaylistOpen: boolean;
  hasStarted: boolean;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  playTrackAt: (index: number) => void;
  seekTo: (seconds: number) => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  loadPlaylist: (urlOrId: string) => void;
  setIsExpanded: (expanded: boolean) => void;
  setIsPlaylistOpen: (open: boolean) => void;
}

const DEFAULT_TRACK: TrackMetadata = {
  id: "",
  title: "Koustuv's YouTube Music Playlist",
  artist: "Curated Playlist",
  thumbnail: "/media/cat-wallpaper.webp",
};

const MusicContext = createContext<MusicContextType | null>(null);

const STORAGE_KEY_PLAYLIST = "v5:music-playlist-id";

export function MusicProvider({ children }: { children: ReactNode }) {
  const [playlistId, setPlaylistId] = useState(USER_PLAYLIST_ID);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState(80);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<TrackMetadata>(DEFAULT_TRACK);
  const [playlistVideos, setPlaylistVideos] = useState<string[]>([]);
  const [playlistIndex, setPlaylistIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const playerRef = useRef<YTPlayerInstance | null>(null);
  const pendingPlayRef = useRef(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load saved playlist ID from localStorage if exists
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PLAYLIST);
      if (saved) setPlaylistId(saved);
    } catch {}
  }, []);

  const updateTrackInfo = useCallback((player: YTPlayerInstance) => {
    try {
      const data = player.getVideoData();
      const videoId = data?.video_id || "";
      const title = data?.title || "Playing Track";
      const rawAuthor = data?.author || "YouTube Music";
      const author = rawAuthor.replace(/\s*-\s*Topic$/i, "");
      const idx = player.getPlaylistIndex();
      const list = player.getPlaylist();

      if (videoId) {
        setCurrentTrack({
          id: videoId,
          title,
          artist: author,
          thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
        });
      }

      if (idx !== undefined && idx >= 0) {
        setPlaylistIndex(idx);
      }

      if (Array.isArray(list) && list.length > 0) {
        setPlaylistVideos(list);
      }

      const dur = player.getDuration();
      if (dur && dur > 0) setDuration(dur);
    } catch {}
  }, []);

  // Poll progress while playing
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        if (playerRef.current) {
          try {
            const time = playerRef.current.getCurrentTime();
            const dur = playerRef.current.getDuration();
            if (typeof time === "number") setCurrentTime(time);
            if (typeof dur === "number" && dur > 0) setDuration(dur);
          } catch {}
        }
      }, 350);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  // Initialize YouTube IFrame Player
  useEffect(() => {
    let unmounted = false;
    const win = typeof window !== "undefined" ? (window as YTWindow) : null;
    if (!win) return;

    function initPlayer() {
      if (unmounted || !win?.YT?.Player) return;

      // Clean up existing instance if any
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {}
        playerRef.current = null;
      }

      try {
        const player = new win.YT.Player("v5-yt-iframe-player", {
          playerVars: {
            listType: "playlist",
            list: playlistId,
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            rel: 0,
            playsinline: 1,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (unmounted) return;
              playerRef.current = event.target;
              setIsReady(true);
              updateTrackInfo(event.target);

              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                event.target.playVideo();
                setHasStarted(true);
              }
            },
            onStateChange: (event) => {
              if (unmounted) return;
              const state = event.data;
              if (state === 1) {
                // PLAYING
                setIsPlaying(true);
                setHasStarted(true);
                updateTrackInfo(event.target);
              } else if (state === 2) {
                // PAUSED
                setIsPlaying(false);
              } else if (state === 0) {
                // ENDED
                updateTrackInfo(event.target);
              }
            },
            onError: (err) => {
              console.warn("YouTube Player error:", err);
            },
          },
        });
      } catch (e) {
        console.warn("Failed to instantiate YouTube player:", e);
      }
    }

    if (win.YT && win.YT.Player) {
      initPlayer();
    } else {
      const existingScript = document.getElementById("v5-yt-script");
      if (!existingScript) {
        const script = document.createElement("script");
        script.id = "v5-yt-script";
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.body.appendChild(script);
      }

      const prevReady = win.onYouTubeIframeAPIReady;
      win.onYouTubeIframeAPIReady = () => {
        if (prevReady) prevReady();
        initPlayer();
      };
    }

    return () => {
      unmounted = true;
    };
  }, [playlistId, updateTrackInfo]);

  // Actions
  const togglePlay = useCallback(() => {
    if (!playerRef.current || !isReady) {
      pendingPlayRef.current = !pendingPlayRef.current;
      setHasStarted(true);
      return;
    }
    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
      setHasStarted(true);
    }
  }, [isPlaying, isReady]);

  const nextTrack = useCallback(() => {
    if (playerRef.current) {
      playerRef.current.nextVideo();
      setHasStarted(true);
    }
  }, []);

  const prevTrack = useCallback(() => {
    if (playerRef.current) {
      playerRef.current.previousVideo();
      setHasStarted(true);
    }
  }, []);

  const playTrackAt = useCallback((index: number) => {
    if (playerRef.current) {
      playerRef.current.playVideoAt(index);
      setHasStarted(true);
      setIsPlaying(true);
    }
  }, []);

  const seekTo = useCallback((seconds: number) => {
    if (playerRef.current) {
      playerRef.current.seekTo(seconds, true);
      setCurrentTime(seconds);
    }
  }, []);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(100, vol));
    setVolumeState(clamped);
    if (playerRef.current) {
      playerRef.current.setVolume(clamped);
      if (clamped > 0 && isMuted) {
        playerRef.current.unMute();
        setIsMuted(false);
      }
    }
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    if (playerRef.current) {
      if (isMuted) {
        playerRef.current.unMute();
        setIsMuted(false);
      } else {
        playerRef.current.mute();
        setIsMuted(true);
      }
    } else {
      setIsMuted((prev) => !prev);
    }
  }, [isMuted]);

  const toggleShuffle = useCallback(() => {
    const next = !isShuffle;
    setIsShuffle(next);
    if (playerRef.current) {
      playerRef.current.setShuffle(next);
    }
  }, [isShuffle]);

  const toggleRepeat = useCallback(() => {
    const next = !isRepeat;
    setIsRepeat(next);
    if (playerRef.current) {
      playerRef.current.setLoop(next);
    }
  }, [isRepeat]);

  const loadPlaylist = useCallback((urlOrId: string) => {
    const id = extractPlaylistId(urlOrId);
    if (!id) return;
    setPlaylistId(id);
    try {
      localStorage.setItem(STORAGE_KEY_PLAYLIST, id);
    } catch {}
    if (playerRef.current) {
      playerRef.current.loadPlaylist({ list: id, listType: "playlist", index: 0 });
      setHasStarted(true);
      setIsPlaying(true);
    }
  }, []);

  return (
    <MusicContext.Provider
      value={{
        playlistId,
        isPlaying,
        isReady,
        isMuted,
        volume,
        currentTime,
        duration,
        isShuffle,
        isRepeat,
        currentTrack,
        playlistVideos,
        playlistIndex,
        isExpanded,
        isPlaylistOpen,
        hasStarted,
        togglePlay,
        nextTrack,
        prevTrack,
        playTrackAt,
        seekTo,
        setVolume,
        toggleMute,
        toggleShuffle,
        toggleRepeat,
        loadPlaylist,
        setIsExpanded,
        setIsPlaylistOpen,
      }}
    >
      {children}

      {/* Hidden YouTube Iframe Mount (Maintains active audio thread in viewport) */}
      <div
        id="v5-yt-mount"
        aria-hidden="true"
        style={{
          position: "fixed",
          bottom: 0,
          right: 0,
          width: "240px",
          height: "180px",
          opacity: 0.001,
          pointerEvents: "none",
          zIndex: -100,
        }}
      >
        <div id="v5-yt-iframe-player" />
      </div>
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return context;
}
