"use client";

import { useState, useEffect, type FormEvent } from "react";
import { Icon } from "@/components/icon";
import { playKeyClick, playSwitch, playStamp, playChime } from "@/lib/sound-fx";
import "./guestbook.css";

export interface GuestbookEntry {
  id: string;
  name: string;
  affiliation?: string;
  message: string;
  stamp: string;
  timestamp: string;
  isUserSubmission?: boolean;
}

const GUESTBOOK_STORAGE_KEY = "v5:guestbook-entries";

const STAMP_OPTIONS = [
  { emoji: "⚡", label: "Architect" },
  { emoji: "👾", label: "Developer" },
  { emoji: "📸", label: "Photographer" },
  { emoji: "🎧", label: "Audiophile" },
  { emoji: "☕", label: "Coffee/Hacker" },
  { emoji: "🚀", label: "Explorer" },
  { emoji: "🐾", label: "Wanderer" },
];

const SEED_ENTRIES: GuestbookEntry[] = [
  {
    id: "seed-1",
    name: "Arjun Mehta",
    affiliation: "Principal Architect, Bengaluru",
    message: "That OSGi service leak diagnostic was legendary. Love the warm paper aesthetic and the retro radio corner!",
    stamp: "⚡",
    timestamp: "Nov 24, 2026",
  },
  {
    id: "seed-2",
    name: "Elena Rostova",
    affiliation: "Design Technologist, Berlin",
    message: "The tactile mechanical clicks and secret terminal hatch are unbelievable craft. 10/10 developer portfolio.",
    stamp: "👾",
    timestamp: "Nov 22, 2026",
  },
  {
    id: "seed-3",
    name: "Devansh Sharma",
    affiliation: "Fellow Rider & Photographer",
    message: "That Western Ghats ridge motorcycle frame is breathtaking! Doing that trail next monsoon season for sure.",
    stamp: "📸",
    timestamp: "Nov 20, 2026",
  },
  {
    id: "seed-4",
    name: "Sarah Lin",
    affiliation: "Tech Talent Lead, Singapore",
    message: "Stumbled upon your site while looking for senior Liferay / Java backend specialists. The Bluedart case study is top tier.",
    stamp: "🚀",
    timestamp: "Nov 18, 2026",
  },
];

export function VisitorGuestbook() {
  const [entries, setEntries] = useState<GuestbookEntry[]>(SEED_ENTRIES);
  const [name, setName] = useState("");
  const [affiliation, setAffiliation] = useState("");
  const [message, setMessage] = useState("");
  const [selectedStamp, setSelectedStamp] = useState("⚡");
  const [submitted, setSubmitted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(GUESTBOOK_STORAGE_KEY);
      if (saved) {
        const parsed: GuestbookEntry[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setEntries([...parsed, ...SEED_ENTRIES]);
        }
      }
    } catch {}
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    playStamp();
    setTimeout(() => playChime(), 120);

    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const newEntry: GuestbookEntry = {
      id: `entry-${Date.now()}`,
      name: name.trim(),
      affiliation: affiliation.trim() || undefined,
      message: message.trim(),
      stamp: selectedStamp,
      timestamp: formattedDate,
      isUserSubmission: true,
    };

    const userEntries = [newEntry, ...entries.filter((ent) => ent.isUserSubmission)];
    try {
      localStorage.setItem(GUESTBOOK_STORAGE_KEY, JSON.stringify(userEntries));
    } catch {}

    setEntries([newEntry, ...entries]);
    setName("");
    setAffiliation("");
    setMessage("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="guestbook" className="guestbook-section wrap section" aria-labelledby="guestbook-title">
      <div className="guestbook-header">
        <div className="guestbook-title-row">
          <h2 id="guestbook-title" className="guestbook-heading">
            GUESTBOOK<span className="glitch-dot">.</span>
          </h2>
          <div className="guestbook-meta-badge">
            <span aria-hidden="true" />
            <span>{entries.length} NOTES RECORDED / DIGITAL LEDGER</span>
          </div>
        </div>
        <p className="guestbook-subheading">
          Stop by, sign your handle, or leave a note for Koustuv. Saved to the ledger for fellow visitors and travelers.
        </p>
      </div>

      <div className="guestbook-layout">
        {/* Form Container */}
        <div className="guestbook-form-pane">
          <form className="guestbook-form" onSubmit={handleSubmit}>
            <div className="guestbook-form-header">
              <span className="guestbook-stamp-display" aria-hidden="true">
                {selectedStamp}
              </span>
              <div>
                <h3 className="guestbook-form-title">SIGN THE LOG</h3>
                <span className="guestbook-form-desc">Tactile &amp; persistent entry</span>
              </div>
            </div>

            {submitted && (
              <div className="guestbook-success-banner" role="status">
                <span>🎉 Your note has been stamped and logged!</span>
              </div>
            )}

            <div className="guestbook-input-group">
              <label htmlFor="guestbook-name">
                YOUR NAME / HANDLE <span className="req">*</span>
              </label>
              <input
                id="guestbook-name"
                type="text"
                required
                maxLength={40}
                placeholder="e.g. Alex Rivera"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={() => playKeyClick()}
              />
            </div>

            <div className="guestbook-input-group">
              <label htmlFor="guestbook-affil">
                ORGANIZATION / ROLE <span className="optional">(OPTIONAL)</span>
              </label>
              <input
                id="guestbook-affil"
                type="text"
                maxLength={50}
                placeholder="e.g. Staff Engineer @ CloudOps"
                value={affiliation}
                onChange={(e) => setAffiliation(e.target.value)}
                onKeyDown={() => playKeyClick()}
              />
            </div>

            <div className="guestbook-input-group">
              <label>SELECT A STAMP</label>
              <div className="guestbook-stamps-row">
                {STAMP_OPTIONS.map((st) => (
                  <button
                    key={st.emoji}
                    type="button"
                    className={`stamp-btn ${selectedStamp === st.emoji ? "active" : ""}`}
                    onClick={() => {
                      playSwitch();
                      setSelectedStamp(st.emoji);
                    }}
                    title={st.label}
                    aria-label={`Select ${st.label} stamp`}
                  >
                    <span>{st.emoji}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="guestbook-input-group">
              <div className="label-with-counter">
                <label htmlFor="guestbook-msg">
                  MESSAGE <span className="req">*</span>
                </label>
                <span className="char-count">{message.length}/240</span>
              </div>
              <textarea
                id="guestbook-msg"
                required
                rows={4}
                maxLength={240}
                placeholder="Drop a note, feedback, or say hello..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={() => playKeyClick()}
              />
            </div>

            <button type="submit" className="guestbook-submit-btn">
              <span>STAMP &amp; SIGN LOG</span>
              <Icon name="arrow-up-right" />
            </button>
          </form>
        </div>

        {/* Ledger Entries List */}
        <div className="guestbook-entries-pane" aria-label="Guestbook entries ledger">
          <div className="guestbook-entries-grid">
            {entries.map((entry) => (
              <article key={entry.id} className="guestbook-card">
                <div className="guestbook-card-top">
                  <div className="guestbook-card-author">
                    <span className="guestbook-avatar" aria-hidden="true">
                      {entry.stamp}
                    </span>
                    <div>
                      <h4 className="guestbook-author-name">{entry.name}</h4>
                      {entry.affiliation && (
                        <p className="guestbook-author-affil">{entry.affiliation}</p>
                      )}
                    </div>
                  </div>
                  <div className="guestbook-card-meta">
                    {entry.isUserSubmission && (
                      <span className="guestbook-new-pill">YOU</span>
                    )}
                    <time className="guestbook-date">{entry.timestamp}</time>
                  </div>
                </div>

                <p className="guestbook-card-text">“{entry.message}”</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
