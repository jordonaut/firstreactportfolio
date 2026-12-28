// Site-wide settings. Fill in the empty values; anything left
// empty is hidden on the site rather than shown as a placeholder.
export const site = {
  name: "Jordan K. Green",
  tagline: "Product designer in Seattle",
  email: "jordan@smaragdine.net", // e.g. "hello@jordankgreen.com"
  linkedin: "https://www.linkedin.com/in/jordonaut", // full URL
  github: "", // hidden for now; restore with "https://github.com/jordonaut"
  resume: "/jordan-k-green-resume.pdf", // path to a PDF in /public, e.g. "/jordan-k-green-resume.pdf"
};

export const nav = [
  { href: "/#work", label: "Work" },
  { href: "/blog/", label: "Writing" },
  { href: "/about/", label: "About" },
];

// Writes text as HTML codes. People and screen readers get the normal
// address. Many spam bots only look for plain text and skip it.
export const encode = (text: string) =>
  Array.from(text, (c) => `&#${c.codePointAt(0)};`).join("");
