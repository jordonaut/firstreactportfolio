// React island: the day/night switch.
//
// Astro renders this to HTML at build time. The `client:load`
// directive in SiteNav.astro then loads React in the browser so
// the button works. Two copies exist (desktop nav and mobile menu),
// so they stay in sync through a "themechange" event on the window.
//
// Figma rule: the label and icon name the theme you GO TO,
// not the theme you are in. In day mode it says "Night" + moon.
import { useEffect, useState } from "react";

const readTheme = () =>
  typeof document !== "undefined" && document.documentElement.dataset.theme === "night" ? "night" : "day";

export default function ThemeToggle({ className = "" }) {
  // The server can't know the visitor's choice, so it renders "day".
  // useEffect corrects it in the browser right after load.
  const [theme, setTheme] = useState("day");

  useEffect(() => {
    setTheme(readTheme());
    const sync = () => setTheme(readTheme());
    window.addEventListener("themechange", sync);
    return () => window.removeEventListener("themechange", sync);
  }, []);

  const next = theme === "day" ? "night" : "day";

  const toggle = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    window.dispatchEvent(new Event("themechange"));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      className={`inline-flex items-center gap-2 rounded-full border border-rule px-3 py-1 t-nav text-ink transition-colors hover:border-accent hover:text-accent ${className}`}
    >
      <span>{next === "night" ? "Night" : "Day"}</span>
      {next === "night" ? <MoonIcon /> : <SunIcon />}
    </button>
  );
}

// Icons exported from the Figma file (icon/moon, icon/sun).
// Stroke uses currentColor so the icon follows the text color.
function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M13.5 9.6C12.5171 9.86245 11.4826 9.86178 10.5001 9.59807C9.51758 9.33436 8.62172 8.81688 7.9024 8.09756C7.18309 7.37825 6.66561 6.48239 6.4019 5.4999C6.13819 4.5174 6.13752 3.48283 6.39997 2.5C5.41591 2.76277 4.51841 3.28005 3.79773 3.9998C3.07706 4.71955 2.55863 5.61639 2.29459 6.6001C2.03055 7.58382 2.03022 8.61972 2.29362 9.6036C2.55703 10.5875 3.07488 11.4847 3.79509 12.2049C4.51531 12.9251 5.41248 13.4429 6.39636 13.7063C7.38025 13.9698 8.41615 13.9694 9.39987 13.7054C10.3836 13.4413 11.2804 12.9229 12.0002 12.2022C12.7199 11.4816 13.2372 10.5841 13.5 9.6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M7.99995 1.2002V2.4002M7.99995 13.6002V14.8002M1.19995 8.0002H2.39995M13.6 8.0002H14.8M3.19995 3.2002L4.04995 4.0502M11.95 11.9502L12.8 12.8002M3.19995 12.8002L4.04995 11.9502M11.95 4.0502L12.8 3.2002M7.99995 5.2002C7.63225 5.2002 7.26815 5.27262 6.92844 5.41333C6.58873 5.55405 6.28006 5.76029 6.02005 6.0203C5.76005 6.2803 5.5538 6.58897 5.41309 6.92868C5.27238 7.26839 5.19995 7.63249 5.19995 8.0002C5.19995 8.3679 5.27238 8.732 5.41309 9.07171C5.5538 9.41142 5.76005 9.72009 6.02005 9.98009C6.28006 10.2401 6.58873 10.4463 6.92844 10.5871C7.26815 10.7278 7.63225 10.8002 7.99995 10.8002C8.74256 10.8002 9.45475 10.5052 9.97985 9.98009C10.505 9.45499 10.8 8.7428 10.8 8.0002C10.8 7.25759 10.505 6.5454 9.97985 6.0203C9.45475 5.49519 8.74256 5.2002 7.99995 5.2002Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
