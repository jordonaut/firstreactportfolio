// Day/night switch and color changer. Loads in <head>, before the
// page paints, so a saved choice never flashes the wrong colors first.
//
// Without this file the site still works: it stays Mint, night mode
// follows the device setting (see global.css), and the controls stay
// hidden.
(function () {
  var root = document.documentElement;
  var device = window.matchMedia("(prefers-color-scheme: dark)");
  var THEMES = ["day", "night"];
  // Each color needs its blocks in src/styles/palettes.css.
  var COLORS = ["mint", "rose", "cedar", "orange", "ginger", "rain", "lotus", "lilac"];

  function saved(key, allowed) {
    try {
      var value = localStorage.getItem(key);
      return allowed.indexOf(value) > -1 ? value : null;
    } catch (e) {
      return null; // storage can be blocked; the controls still work for this page
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  // Show the current choice in the color changer, if this page has one.
  function sync() {
    document.querySelectorAll("[data-color-changer] input").forEach(function (input) {
      input.checked = input.value === root.dataset[input.dataset.sets];
    });
    showName(root.dataset.color);
  }

  // The name and dot at the top right of the color changer.
  function showName(color) {
    var label = document.querySelector("[data-color-name]");
    if (!label) return;
    label.dataset.swatch = color;
    label.firstElementChild.textContent = color;
  }

  function set(key, value) {
    root.dataset[key] = value;
    save(key, value);
    sync();
  }

  function apply() {
    root.dataset.theme = saved("theme", THEMES) || (device.matches ? "night" : "day");
    root.dataset.color = saved("color", COLORS) || "mint";
    sync();
  }

  root.classList.add("js"); // shows the parts that need JavaScript
  apply();

  // No saved choice yet: keep following the device.
  device.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", sync);
  // The browser Back button can bring back an older copy of a page.
  window.addEventListener("pageshow", apply);

  // The switch in the top menu
  document.addEventListener("click", function (event) {
    if (!event.target.closest("[data-theme-toggle]")) return;
    set("theme", root.dataset.theme === "night" ? "day" : "night");
  });

  // The color changer: a dot, or the sun and moon
  document.addEventListener("change", function (event) {
    var key = event.target.dataset.sets;
    if (key) set(key, event.target.value);
  });

  // Point at a dot to see its name
  document.addEventListener("pointerover", function (event) {
    if (!document.querySelector("[data-color-name]")) return;
    var dot = event.target.closest("label[data-swatch]");
    showName(dot ? dot.dataset.swatch : root.dataset.color);
  });
})();
