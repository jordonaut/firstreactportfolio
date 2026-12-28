// Case study side menu: marks the section you are reading.
// Works in every browser. Without this file the menu links still work,
// and no row is marked.
(function () {
  var links = Array.from(document.querySelectorAll("[data-section-menu] a"));
  var headings = links.map(function (link) {
    return document.getElementById(decodeURIComponent(link.hash.slice(1)));
  });
  if (!links.length || headings.indexOf(null) > -1) return;

  var picked = -1; // the link you just used, until you scroll by hand
  var waiting = false;

  function current() {
    if (picked > -1) return picked;
    // The last heading that passed a line near the top of the window.
    // Near the end of the page the line slides down, because the last
    // headings cannot reach the top.
    var height = window.innerHeight;
    var left = document.documentElement.scrollHeight - height - window.scrollY;
    var line = height * (left < height ? 1 - 0.75 * (Math.max(left, 0) / height) : 0.25);
    var now = 0;
    headings.forEach(function (heading, i) {
      if (heading.getBoundingClientRect().top <= line) now = i;
    });
    return now;
  }

  function mark() {
    waiting = false;
    var now = current();
    links.forEach(function (link, i) {
      if (i === now) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function later() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(mark);
  }

  function release() {
    picked = -1;
  }

  links.forEach(function (link, i) {
    link.addEventListener("click", function () {
      picked = i;
      later();
    });
  });
  ["wheel", "touchmove", "keydown", "pointerdown"].forEach(function (name) {
    window.addEventListener(name, release, { passive: true });
  });
  window.addEventListener("scroll", later, { passive: true });
  window.addEventListener("resize", later);
  mark();
})();
