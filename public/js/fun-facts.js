// Fun facts card: each click shows the next fact, then starts over.
// Without this file, the card shows every fact as a list.
(function () {
  var card = document.querySelector("[data-fun-facts]");
  if (!card) return;

  var facts = Array.from(card.querySelectorAll("li"), function (li) {
    return li.textContent.trim();
  });
  var text = card.querySelector("[data-fact]");
  var count = card.querySelector("[data-fact-number]");
  var current = 0;

  card.querySelector("[data-next-fact]").addEventListener("click", function () {
    current = (current + 1) % facts.length;
    text.textContent = facts[current]; // role="status" reads this aloud
    count.textContent = current + 1;
  });
})();
