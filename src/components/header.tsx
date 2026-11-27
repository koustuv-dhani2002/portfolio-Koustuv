"use client";
import { Icon } from "@/components/icon";
import { profile } from "@/content/profile";
import { LEGACY_RESUME } from "@/lib/files";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SoundToggle } from "./sound-toggle";
import { playSwitch } from "@/lib/sound-fx";

export function Header() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const menuRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (!open) return;
    const dismissOutside = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Node &&
        !menuRef.current?.contains(target) &&
        !toggleRef.current?.contains(target)
      )
        setOpen(false);
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismissOutside, true);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside, true);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  const links: { label: string; href: string; isRoute?: boolean }[] = [
    { label: "About", href: isHome ? "#about" : "/#about" },
    { label: "Portfolio", href: isHome ? "#portfolio" : "/#portfolio" },
    { label: "Photography", href: "/photography", isRoute: true },
    { label: "Music", href: "/music", isRoute: true },
    { label: "Guestbook", href: isHome ? "#guestbook" : "/#guestbook" },
    { label: "Writing", href: isHome ? "#writing" : "/#writing" },
    { label: "Contact", href: isHome ? "#contact" : "/#contact" },
  ];

  return (
    <header className="header">
      <Link
        className="wordmark"
        data-cyber={profile.wordmark}
        href={isHome ? "#home" : "/"}
        aria-label={`${profile.name}, home`}
      >
        {profile.wordmark}
        <span>
          <Icon name="starburst" />
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) =>
          link.isRoute ? (
            <Link
              key={link.label}
              href={link.href}
              data-cyber={link.label}
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={() => playSwitch()}
            >
              {link.label}
            </Link>
          ) : (
            <a
              key={link.label}
              href={link.href}
              data-cyber={link.label}
              onClick={() => playSwitch()}
            >
              {link.label}
            </a>
          ),
        )}
        <SoundToggle />
      </nav>
      <a className="header-note" href={isHome ? "#contact" : "/#contact"}>
        LET’S TALK{" "}
        <span>
          <Icon name="arrow-up-right" />
        </span>
      </a>
      <button
        ref={toggleRef}
        className="menu-button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "CLOSE" : "MENU"} <Icon name={open ? "minus" : "plus"} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            ref={menuRef}
            id="mobile-menu"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: reduced ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {links.map((link) =>
              link.isRoute ? (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    playSwitch();
                    setOpen(false);
                  }}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label} <Icon name="arrow-up-right" />
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    playSwitch();
                    setOpen(false);
                  }}
                >
                  {link.label} <Icon name="arrow-up-right" />
                </a>
              ),
            )}
            <div style={{ padding: "8px 0" }}>
              <SoundToggle />
            </div>
            <a
              className="mobile-resume-button"
              href={LEGACY_RESUME}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              aria-label="My Resume (PDF on Google Drive, opens in a new tab)"
            >
              My Resume <Icon name="arrow-up-right" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
