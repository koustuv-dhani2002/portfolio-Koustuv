"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { profile } from "@/content/profile";
import { SkillMachine } from "./skill-machine";
import { PageCurl } from "./page-curl";
import "./skill-factory.css";
import {
  motion,
  useMotionValueEvent,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(listener: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}
const readReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;
const serverReducedMotion = () => true;

const interests = [
  {
    name: "Liferay DXP & OSGi",
    detail: "Modular. Scalable. Enterprise.",
    description:
      "Architecting custom MVC portlets, Service Builder, and OSGi bundles for Liferay DXP 7.4.",
    kind: "agents",
  },
  {
    name: "Portal Migrations",
    detail: "Upgrade without downtime.",
    description:
      "Leading end-to-end DXP 7.1/7.2 to 7.4 migrations, refactoring legacy hooks to OOTB.",
    kind: "vision",
  },
  {
    name: "Performance & Diagnostics",
    detail: "Root cause, not guesswork.",
    description:
      "Hunting memory leaks and bottlenecks via heap dump analysis, logs, and Glowroot.",
    kind: "explain",
  },
  {
    name: "Cloud PaaS/SaaS & Infra",
    detail: "Make the platform resilient.",
    description:
      "Deploying Elasticsearch, SSO, LDAP, Docker, and clustering across cloud and on-prem.",
    kind: "infra",
  },
  {
    name: "Client Extensions & Objects",
    detail: "Decoupled by design.",
    description:
      "Building React-based workflows, Liferay Objects, and Spring Boot microservices cleanly.",
    kind: "design",
  },
  {
    name: "VAPT & Security Hardening",
    detail: "Secure from the source.",
    description:
      "Executing VAPT/SAST remediation, SSL/TLS hardening, and patching critical CVEs.",
    kind: "human",
  },
] as const;

function Portrait({
  index,
  progress,
  reduced,
  mobile,
}: {
  index: number;
  progress: MotionValue<number>;
  reduced: boolean;
  mobile: boolean;
}) {
  const interest = interests[index];
  // Mobile gets six separate passes, with a small gap before the next poster.
  // The name reveal follows as the last poster clears the viewport.
  const start = mobile ? 0.01 + index * 0.126 : index * 0.105 * 0.78;
  const end = start + (mobile ? 0.118 : 0.46 * 0.78);
  const fade = mobile ? 0.012 : 0.035;
  const opacity = useTransform(
    progress,
    [start, start + fade, end - fade, end],
    [0, 1, 1, 0],
  );
  const x = useTransform(
    progress,
    mobile ? [start, start + 0.035, end - 0.035, end] : [start, end],
    mobile ? ["105vw", "24vw", "16vw", "-70vw"] : ["110vw", "-70vw"],
  );
  const y = useTransform(
    progress,
    [start, mobile ? (start + end) / 2 : start + 0.23, end],
    [18, -18, 18],
  );
  const rotate = useTransform(progress, [start, end], [3, -3]);
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(opacity, "change", (value) => setVisible(value > 0.4));

  return (
    <motion.article
      className={`walk-portrait walk-portrait--${interest.kind}`}
      style={reduced ? undefined : { opacity, x, y, rotate }}
      aria-hidden={!reduced && !visible}
    >
      <div className="walk-portrait-top">
        <span>THE CURIOSITY CHRONICLES</span>
        <span>0{index + 1} / 06</span>
      </div>
      <div className="walk-comic-art" aria-hidden="true">
        <span className="walk-comic-burst" />
        <SkillMachine kind={interest.kind} />
        <span className="walk-comic-word">
          {
            ["OSGi!", "UPGRADE!", "TRACE!", "DEPLOY!", "BUILD!", "SECURE!"][
              index
            ]
          }
        </span>
      </div>
      <div className="walk-portrait-copy">
        <p>{interest.detail}</p>
        <h3>{interest.name}</h3>
        <span>{interest.description}</span>
      </div>
    </motion.article>
  );
}

/** A still, edge-to-edge poster wall for the reduced-motion scene. */
function PosterBackdrop({ progress }: { progress: MotionValue<number> }) {
  return (
    <div className="walk-poster-backdrop">
      <div className="walk-poster-plane">
        {[0, 1, 2, 3].map((copy) => (
          <div
            className="walk-poster-group"
            key={copy}
            aria-hidden={copy > 0 ? true : undefined}
          >
            {interests.map((interest, index) => (
              <Portrait
                key={interest.kind}
                index={index}
                progress={progress}
                reduced
                mobile
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// Clipped portrait and wallpaper imagery for the name finale.
const finaleArtwork = [
  "/face.png",
  "/media/cat-wallpaper.webp",
  "/face-cyber.png",
];

function FinaleFrame({
  index,
  artwork,
  progress,
  mobile,
}: {
  index: number;
  artwork?: string;
  progress: MotionValue<number>;
  mobile: boolean;
}) {
  const start = (mobile ? 0.77 : 0.75) + index * 0.034;
  const opacity = useTransform(
    progress,
    [start, start + 0.006, start + 0.034, Math.min(1, start + 0.042)],
    [0, 1, 1, artwork ? 0 : 1],
  );
  const scale = useTransform(
    progress,
    [start, Math.min(1, start + 0.042)],
    [1.12, 1],
  );
  return (
    <motion.div
      className={`walk-finale-name${artwork ? "" : " walk-finale-settled"}`}
      style={{
        opacity,
        scale,
        backgroundImage: artwork ? `url(${artwork})` : undefined,
      }}
    >
      {profile.name.split(" ").length > 1 ? (
        profile.name
          .split(" ")
          .map((part, index) => <span key={index}>{part.toUpperCase()} </span>)
      ) : (
        <span>{profile.name.toUpperCase()}</span>
      )}
    </motion.div>
  );
}

export default function SkillFactory({ onClose }: { onClose: () => void }) {
  const track = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);
  const returnTop = useRef(0);
  const [closing, setClosing] = useState(false);
  const sceneProgress = useMotionValue(0);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    readReducedMotion,
    serverReducedMotion,
  );
  const [ready, setReady] = useState(true);
  const [complete, setComplete] = useState(false);
  // Resolve the viewport before choosing a source so phones never fetch both.
  const [mobile, setMobile] = useState<boolean | null>(null);
  // Normal motion retains the scroll-driven journey on mobile and desktop.
  const staticMode = reduced;
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const walkY = useTransform(
    sceneProgress,
    [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    [0, -10, 0, -10, 0, -10, 0, -10, 0, -6, 0],
  );
  const walkRotate = useTransform(
    sceneProgress,
    [0, 0.12, 0.25, 0.37, 0.5, 0.62, 0.75, 0.87, 1],
    [0, -1.6, 1.6, -1.6, 1.6, -1.6, 1.6, -0.8, 0],
  );
  const walkScale = useTransform(sceneProgress, [0, 0.74, 0.88], [1, 1.1, 0.96]);
  const walkOpacity = useTransform(sceneProgress, [0, 0.72, 0.82], [1, 1, 0]);

  useEffect(() => {
    const breakpoint = window.matchMedia("(max-width: 700px)");
    const syncLayout = () => setMobile(breakpoint.matches);
    syncLayout();
    breakpoint.addEventListener("change", syncLayout);
    return () => breakpoint.removeEventListener("change", syncLayout);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (closingRef.current) return;
    sceneProgress.set(value);
    setComplete(value >= 0.995);
  });

  useEffect(() => {
    const section = track.current?.closest("section");
    if (!section) return;
    // The reveal takes the introduction's place, and expands into a native
    // scroll track. The sticky stage pins every visible pixel until its end.
    returnTop.current = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: returnTop.current,
      behavior: "instant",
    });
    track.current
      ?.querySelector<HTMLButtonElement>(".walk-return-flap")
      ?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (closing)
      window.scrollTo({ top: returnTop.current, behavior: "instant" });
  }, [closing]);

  function close() {
    if (closingRef.current) return;
    closingRef.current = true;
    if (reduced) {
      onClose();
      window.scrollTo({ top: returnTop.current, behavior: "instant" });
    } else {
      setClosing(true);
    }
  }

  return (
    <div
      ref={track}
      className={`factory-dialog${staticMode ? " walk-static" : ""}${reduced ? " walk-poster-scene" : ""}${closing ? " walk-closing" : ""}`}
      role="region"
      aria-label="A walk through my interests"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          close();
        }
      }}
    >
      <div className="factory-reveal">
        <motion.div
          className="walk-stage"
          initial={false}
          animate={{
            clipPath: closing
              ? [
                  "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%)",
                  "polygon(100% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 100%)",
                  "polygon(100% 100%, 100% 100%, 100% 100%, 100% 100%, 100% 100%)",
                ]
              : "none",
          }}
          transition={{ duration: reduced ? 0 : 0.75, ease: [0.65, 0, 0.2, 1] }}
          onAnimationComplete={() => {
            if (closingRef.current) onClose();
          }}
        >
          <button
            className="walk-return-flap"
            onClick={close}
            disabled={closing}
            aria-label="Flip back to introduction and work experience"
            title="Flip back to work experience"
          >
            <PageCurl />
          </button>
          <motion.img
            className="walk-video"
            src="/media/walking-cutout.webp"
            alt={`Full-body 3D character of ${profile.name}`}
            width={1280}
            height={720}
            onLoad={() => setReady(true)}
            style={
              staticMode
                ? undefined
                : {
                    y: walkY,
                    rotate: walkRotate,
                    scale: walkScale,
                    opacity: walkOpacity,
                  }
            }
          />
          {!staticMode && (
            <div className="walk-finale" aria-hidden="true">
              {finaleArtwork.map((artwork, index) => (
                <FinaleFrame
                  key={artwork}
                  artwork={artwork}
                  index={index}
                  progress={sceneProgress}
                  mobile={!!mobile}
                />
              ))}
              <FinaleFrame
                index={finaleArtwork.length}
                progress={sceneProgress}
                mobile={!!mobile}
              />
            </div>
          )}
          <div className="walk-grid" aria-hidden="true" />
          <header className="walk-header">
            <div>
              <p className="walk-eyebrow">BEHIND THE PAPER / {profile.name.toUpperCase()}</p>
              <h2>
                Always moving.
                <br />
                <em>Always curious.</em>
              </h2>
            </div>
          </header>
          {reduced ? (
            <PosterBackdrop progress={sceneProgress} />
          ) : (
            <div className="walk-gallery">
              {interests.map((interest, index) => (
                <Portrait
                  key={interest.kind}
                  index={index}
                  progress={sceneProgress}
                  reduced={staticMode}
                  mobile={!!mobile}
                />
              ))}
            </div>
          )}
          <div
            className="walk-instruction"
            data-complete={complete || staticMode}
            aria-live="polite"
          >
            <span aria-hidden="true">↓</span>
            {staticMode
              ? "Six fields. One curious mind."
              : complete
                ? "That’s my world. Keep scrolling."
                : ready
                  ? "Scroll to walk with me"
                  : "Getting ready to walk…"}
          </div>
          <footer className="walk-footer">
            <a className="walk-skip" href="#portfolio">
              {complete || staticMode
                ? "EXPLORE MY PROJECTS"
                : "SKIP TO PROJECTS"}{" "}
              <span aria-hidden="true">↘</span>
            </a>
          </footer>
          <div className="walk-progress" aria-hidden="true">
            <motion.div style={{ scaleX: progressScale }} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
