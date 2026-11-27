// User YouTube Music Playlist Configuration
// Direct reference: https://music.youtube.com/playlist?list=PL5zVJJK8GdSQST5HDn2CTQUF7-0jTz51v

export const USER_PLAYLIST_ID = "PL5zVJJK8GdSQST5HDn2CTQUF7-0jTz51v";
export const USER_PLAYLIST_URL = `https://music.youtube.com/playlist?list=${USER_PLAYLIST_ID}`;

export interface TrackMetadata {
  id: string;
  title: string;
  artist: string;
  thumbnail: string;
  duration?: string;
}

export function extractPlaylistId(input: string): string | null {
  if (!input) return null;
  const trimmed = input.trim();

  // If directly a playlist ID (starts with PL or RD or OLAK)
  if (/^[A-Za-z0-9_-]{12,}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    const listParam = url.searchParams.get("list");
    if (listParam) return listParam;
  } catch {
    // Regex fallback
    const match = trimmed.match(/[?&]list=([A-Za-z0-9_-]+)/);
    if (match && match[1]) return match[1];
  }

  return null;
}
