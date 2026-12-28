// Day/night switch and color changer. Loads in <head>, before the
// page paints, so a saved choice never flashes the wrong colors first.
//
// Without this file the site still works: it stays Emerald, night
// mode follows the device setting (see global.css), and the controls
// stay hidden.
(function () {
  var root = document.documentElement;
  var device = window.matchMedia("(prefers-color-scheme: dark)");
  var THEMES = ["day", "night"];
  // Each color needs its blocks in src/styles/palettes.css.
  var COLORS = ["emerald", "ruby", "amber", "topaz", "turquoise", "sapphire", "amethyst"];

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

  // Show the current choice in every color changer on the page.
  function sync() {
    document.querySelectorAll("[data-color-changer] input").forEach(function (input) {
      input.checked = input.value === root.dataset[input.dataset.sets];
    });
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.setAttribute("aria-pressed", root.dataset.theme === "night");
    });
    showName(root.dataset.color);
  }

  // The name and dot at the top right of the color changer.
  function showName(color) {
    document.querySelectorAll("[data-color-name]").forEach(function (label) {
      label.dataset.swatch = color;
      label.firstElementChild.textContent = color;
    });
  }

  function set(key, value) {
    root.dataset[key] = value;
    save(key, value);
    sync();
  }

  function apply() {
    root.dataset.theme = saved("theme", THEMES) || (device.matches ? "night" : "day");
    root.dataset.color = saved("color", COLORS) || "emerald";
    sync();
  }

  root.classList.add("js"); // shows the parts that need JavaScript
  apply();

  // No saved choice yet: keep following the device.
  device.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", sync);
  // The browser Back button can bring back an older copy of a page.
  window.addEventListener("pageshow", apply);

  // The menu: close it with a link, a click outside, or Escape.
  document.addEventListener("click", function (event) {
    var menu = document.querySelector("[data-menu][open]");
    if (menu && (!menu.contains(event.target) || event.target.closest("a"))) menu.open = false;
  });
  document.addEventListener("keydown", function (event) {
    var menu = document.querySelector("[data-menu][open]");
    if (event.key !== "Escape" || !menu) return;
    menu.open = false;
    menu.querySelector("summary").focus();
  });

  // The day/night button in the header
  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-theme-toggle]")) set("theme", root.dataset.theme === "night" ? "day" : "night");
  });

  // The color changer: a dot
  document.addEventListener("change", function (event) {
    var key = event.target.dataset.sets;
    if (key) set(key, event.target.value);
  });

  // Keyboard: arrow keys only move between the choices. Enter picks one.
  // (Space also works; the browser does that by itself.)
  document.addEventListener("keydown", function (event) {
    var input = event.target;
    if (!input.dataset.sets) return;
    var step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (step) {
      event.preventDefault(); // the browser would pick the color right away
      var group = Array.from(document.getElementsByName(input.name));
      group[(group.indexOf(input) + step + group.length) % group.length].focus();
    } else if (event.key === "Enter") {
      event.preventDefault();
      set(input.dataset.sets, input.value);
    }
  });

  // Point at a dot, or move to it with the keyboard, to see its name
  function preview(event) {
    var dot = event.target.closest("label[data-swatch]");
    showName(dot ? dot.dataset.swatch : root.dataset.color);
  }
  document.addEventListener("pointerover", preview);
  document.addEventListener("focusin", function (event) {
    preview(event);
    skipOthers(event.target, true); // Tab leaves the row from any dot
  });
  document.addEventListener("focusout", function (event) {
    showName(root.dataset.color);
    skipOthers(event.target, false);
  });

  function skipOthers(input, on) {
    if (!input.dataset.sets) return;
    document.getElementsByName(input.name).forEach(function (other) {
      other.tabIndex = on && other !== input ? -1 : 0;
    });
  }
})();
