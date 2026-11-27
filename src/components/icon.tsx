const paths = {
  "arrow-up-right": "M5 19 19 5M5 5h14v14",
  "arrow-down": "M12 4v16m-7-7 7 7 7-7",
  "arrow-left": "M19 12H5m7 7-7-7 7-7",
  "arrow-right": "M5 12h14m-7-7 7 7-7 7",
  starburst: "M12 2v20M2 12h20M5 5l14 14M5 19 19 5",
  send: "m22 2-7 20-4-9-9-4 20-7ZM11 13 22 2",
  enter: "M20 4v9H4m6-6-6 6 6 6",
  close: "m6 6 12 12M6 18 18 6",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  menu: "M3 12h18M3 6h18M3 18h18",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  breach: "m12 2 10 10-10 10L2 12Zm0 6 4 4-4 4-4-4Z",
  terminal: "m4 6 6 6-6 6m9 0h7",
  engine: "m7 6-5 6 5 6m10-12 5 6-5 6m-3-15-4 18",
  lost: "M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 4h.01",
  branch: "M5 3v10h14m-5-5 5 5-5 5",
  camera: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  "map-pin": "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM12 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  maximize: "M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3",
  music: "M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  "skip-back": "M19 20L9 12l10-8v16zM5 19V5h2v14H5z",
  "skip-forward": "M5 4l10 8-10 8V4zm14 15V5h-2v14h2z",
  play: "m5 3 14 9-14 9V3z",
  pause: "M6 4h4v16H6zm8 0h4v16h-4z",
  volume: "M11 5L6 9H2v6h4l5 4V5zm4.5 3c.9.9 1.5 2.2 1.5 4s-.6 3.1-1.5 4M19 5a9.96 9.96 0 0 1 0 14",
  "volume-x": "M11 5L6 9H2v6h4l5 4V5zm12 4l-6 6m0-6l6 6",
  radio: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9m14.2 0c3.9 3.9 3.9 10.3 0 14.2M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.4m8.4 0c2.3 2.3 2.3 6.1 0 8.4M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
} as const;

/** Decorative glyphs: visible labels carry the accessible name. */
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      className="glyph"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  );
}
