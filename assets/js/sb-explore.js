// Explore and Data pages: filter chips (topics, research areas), and the sticky jump bar's offset
// below the fixed navbar. Without JS every demo shows and the bar sits below the navbar's usual height.
(function () {
  "use strict";
  function start() {
    var nav = document.getElementById("navbar");
    var bar = document.querySelector(".sb-x-jump");
    function offset() {
      if (nav && bar) bar.style.top = nav.offsetHeight + "px";
    }
    offset();
    window.addEventListener("resize", offset);

    // each filter bar controls the cards of its own section (Demos on /data/, Curiosities on /explore/)
    Array.prototype.slice.call(document.querySelectorAll(".sb-x-filter")).forEach(function (group) {
      var section = group.parentNode;
      var chips = Array.prototype.slice.call(group.querySelectorAll(".sb-x-chip"));
      var cards = Array.prototype.slice.call(section.querySelectorAll(".sb-x-demo, .sb-x-cur"));
      function show(area) {
        chips.forEach(function (o) { o.setAttribute("aria-pressed", String(o.getAttribute("data-area") === area)); });
        cards.forEach(function (d) { d.hidden = !!area && d.getAttribute("data-area") !== area; d.classList.remove("sb-x-wide"); });
        var shown = cards.filter(function (d) { return !d.hidden && d.classList.contains("sb-x-cur"); });
        if (shown.length % 2) shown[shown.length - 1].classList.add("sb-x-wide");  // no half-empty last row
      }
      chips.forEach(function (c) { c.addEventListener("click", function () { show(c.getAttribute("data-area")); }); });
      show("");
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
