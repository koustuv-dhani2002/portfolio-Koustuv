"use client";
import { Icon } from "@/components/icon";
import { profile } from "@/content/profile";
import Image from "next/image";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

const SESSION_KEY = "v5:panda-intro-seen";

export function PandaIntro({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(false);
  const content = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  function dismiss() {
    const restoreFocus = overlay.current?.contains(document.activeElement);
    setActive(false);
    if (restoreFocus) {
      requestAnimationFrame(() =>
        content.current?.focus({ preventScroll: true }),
      );
    }
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Deep links and return visits go straight to the content.
    if (preference.matches || window.location.hash || document.hidden) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Storage can be unavailable in privacy modes; the intro remains skippable.
    }
    setActive(true);
  }, []);

  useEffect(() => {
    if (!active) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setTimeout(dismiss, 2400);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    const onPreference = () => {
      if (preference.matches) dismiss();
    };
    const onVisibility = () => {
      if (document.hidden) dismiss();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onVisibility);
    preference.addEventListener("change", onPreference);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVisibility);
      preference.removeEventListener("change", onPreference);
    };
  }, [active]);

  return (
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            ref={overlay}
            className="panda-intro"
            role="region"
            aria-label="Welcome animation"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration: 0.2 }}
          >
            <div className="panda-intro-art" aria-hidden="true">
              <motion.div
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <Image
                  src="/batman-logo.png"
                  alt="Batman Emblem"
                  width={220}
                  height={220}
                  priority
                  style={{
                    display: "block",
                    margin: "0 auto 20px",
                    width: "clamp(130px, 32vw, 230px)",
                    height: "auto",
                    objectFit: "contain",
                  }}
                />
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                {profile.name.toUpperCase()}
              </motion.p>
              <motion.span
                className="eyebrow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.4 }}
              >
                A CURIOUS MIND. SERIOUS ABOUT BUILDING.
              </motion.span>
            </div>
            <button type="button" className="panda-skip" onClick={dismiss}>
              SKIP INTRO <Icon name="arrow-up-right" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <div ref={content} inert={active} tabIndex={-1} className="intro-content">
        {children}
      </div>
    </>
  );
}
