// Shows one fact at a time, in a new random order on each visit.
// If this file does not load, visitors see a short list instead.
// A page can hold two copies of the card, so this file can run twice.
if (!customElements.get("fun-facts")) customElements.define(
  "fun-facts",
  class extends HTMLElement {
    connectedCallback() {
      this.classList.add("on"); // switches the styles from list to one fact
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => this.start(), { once: true });
      } else {
        this.start();
      }
    }

    start() {
      const facts = Array.from(this.querySelectorAll("li"), (li) => li.textContent.trim());
      for (let i = facts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [facts[i], facts[j]] = [facts[j], facts[i]];
      }

      const text = this.querySelector(".fact");
      let current = 0;
      text.textContent = facts[0];
      text.setAttribute("role", "status"); // screen readers hear each new fact

      this.querySelector("button").addEventListener("click", () => {
        current = (current + 1) % facts.length;
        text.textContent = facts[current];
      });
    }
  },
);
