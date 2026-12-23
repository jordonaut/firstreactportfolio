// Day/night switch. Loads in <head>, before the page paints, so a
// saved choice never flashes the wrong theme first.
//
// Without this file the site still works: night mode follows the
// device setting (see global.css) and the switch stays hidden.
(function () {
  var root = document.documentElement;
  var device = window.matchMedia("(prefers-color-scheme: dark)");

  function saved() {
    try {
      var value = localStorage.getItem("theme");
      return value === "night" || value === "day" ? value : null;
    } catch (e) {
      return null; // storage can be blocked; the switch still works for this page
    }
  }

  function apply() {
    root.dataset.theme = saved() || (device.matches ? "night" : "day");
  }

  root.classList.add("js"); // shows the parts that need JavaScript
  apply();

  // No saved choice yet: keep following the device.
  device.addEventListener("change", apply);

  document.addEventListener("click", function (event) {
    if (!event.target.closest("[data-theme-toggle]")) return;
    var next = root.dataset.theme === "night" ? "day" : "night";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
  });
})();
