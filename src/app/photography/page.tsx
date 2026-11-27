import type { Metadata } from "next";
import { Header } from "@/components/header";
import { PhotographySection } from "@/components/photography-section";
import { TerminalHatch } from "@/components/terminal-hatch";
import { Icon } from "@/components/icon";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: `Photography — ${profile.name}`,
  description:
    "A visual journal of light, shadows, and quiet architecture by Koustuv Dhani.",
  alternates: { canonical: "/photography" },
};

export default function PhotographyPage() {
  return (
    <>
      <a className="skip-link" href="#photography">
        Skip to content
      </a>
      <div id="home" />
      <Header />
      <main id="main">
        <PhotographySection />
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
            aria-label="Social links"
            style={{ display: "flex", gap: "20px" }}
          >
            <a href="/">
              Home <Icon name="arrow-up-right" />
            </a>
            <a href="/music">
              Music <Icon name="arrow-up-right" />
            </a>
            <a href="/#guestbook">
              Guestbook <Icon name="arrow-up-right" />
            </a>
            <a href={`mailto:${profile.email}`}>
              Email <Icon name="arrow-up-right" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <Icon name="arrow-up-right" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <Icon name="arrow-up-right" />
            </a>
          </nav>
        </div>
      </footer>
      <TerminalHatch />
    </>
  );
}
