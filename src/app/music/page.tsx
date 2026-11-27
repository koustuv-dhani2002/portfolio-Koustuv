import type { Metadata } from "next";
import { Header } from "@/components/header";
import { ReactMusicPlayer } from "@/components/react-music-player";
import { Icon } from "@/components/icon";
import { profile } from "@/content/profile";
import { USER_PLAYLIST_URL } from "@/content/music";

export const metadata: Metadata = {
  title: `Music — ${profile.name}`,
  description:
    "Listen to Koustuv Dhani's curated YouTube Music playlist through a custom React.js music player.",
  alternates: { canonical: "/music" },
};

export default function MusicPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="home" />
      <Header />
      <main id="main">
        <section
          className="wrap section"
          style={{
            paddingBlock: "60px 80px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
          aria-labelledby="music-page-title"
        >
          <div style={{ textAlign: "center", marginBottom: "40px", maxWidth: "640px" }}>
            <h1
              id="music-page-title"
              style={{
                font: "800 clamp(42px, 8vw, 84px) / 0.88 var(--font-display), sans-serif",
                letterSpacing: "-2px",
                margin: "0 0 16px",
                textTransform: "uppercase",
              }}
            >
              MUSIC<span className="glitch-dot">.</span>
            </h1>
            <p
              style={{
                fontFamily: "var(--font-body), sans-serif",
                fontSize: "16px",
                lineHeight: "1.6",
                opacity: 0.85,
                margin: "0 0 14px",
              }}
            >
              Curated YouTube Music playlist running through a custom React.js audio player.
              Music continues playing in the background as you explore the rest of the site.
            </p>
            <a
              href={USER_PLAYLIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontFamily: "var(--font-mono, monospace)",
                fontSize: "12px",
                fontWeight: 600,
                color: "var(--accent)",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              Open Playlist on YouTube Music <Icon name="arrow-up-right" />
            </a>
          </div>

          {/* Central React Music Player */}
          <ReactMusicPlayer />
        </section>
      </main>

      <footer className="wrap section" style={{ paddingTop: 0 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "32px",
            borderTop: "1px solid var(--ink)",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <a className="wordmark" href="/">
            {profile.wordmark}
            <span>
              <Icon name="starburst" />
            </span>
          </a>
          <nav
            aria-label="Footer links"
            style={{ display: "flex", gap: "20px" }}
          >
            <a href="/">
              Home <Icon name="arrow-up-right" />
            </a>
            <a href="/photography">
              Photography <Icon name="arrow-up-right" />
            </a>
            <a href="/#guestbook">
              Guestbook <Icon name="arrow-up-right" />
            </a>
            <a href={`mailto:${profile.email}`}>
              Email <Icon name="arrow-up-right" />
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
