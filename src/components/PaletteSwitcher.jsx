// React island. Astro renders it to HTML at build time,
// then loads React for it only when the browser is idle (client:idle).
import { useEffect, useState } from "react";

const palettes = [
  { id: "hot-pink", scent: "Rose", color: "#FF69B4" },
  { id: "red", scent: "Cedar", color: "#B33F3F" },
  { id: "orange", scent: "Orange", color: "#FF7133" },
  { id: "yellow", scent: "Ginger", color: "#FBEA67" },
  { id: "green", scent: "Mint", color: "#21F3A4" },
  { id: "turquoise", scent: "Rain", color: "#40E0D0" },
  { id: "indigo", scent: "Lotus", color: "#6B6BFF" },
  { id: "violet", scent: "Lilac", color: "#B388FF" },
];
const DEFAULT = palettes.findIndex((p) => p.id === "green");

export default function PaletteSwitcher() {
  // Start from the default on the server; read the saved palette in the browser.
  const [index, setIndex] = useState(DEFAULT);
  const [pulse, setPulse] = useState(false);
  const current = palettes[index];

  useEffect(() => {
    const saved = document.documentElement.dataset.palette;
    const i = palettes.findIndex((p) => p.id === saved);
    if (i >= 0) setIndex(i);
  }, []);

  const cycle = () => {
    const next = (index + 1) % palettes.length;
    const p = palettes[next];
    document.documentElement.dataset.palette = p.id;
    try {
      sessionStorage.setItem("palette", p.id);
    } catch {}
    setIndex(next);
    setPulse(true);
    setTimeout(() => setPulse(false), 300);
  };

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Change color palette. Current: ${current.scent}`}
      title={current.scent}
      className={`rounded-full p-2 transition-transform hover:scale-110 ${pulse ? "scale-125" : ""}`}
    >
      <svg
        viewBox="0 0 24 24"
        width="28"
        height="28"
        fill="none"
        stroke={current.color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{ transition: "stroke 0.3s ease" }}
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  );
}
