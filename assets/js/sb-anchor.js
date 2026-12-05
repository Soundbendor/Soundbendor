// Direct links to single entries (publications, theses, PI page, project cards).
// - .sb-anchor (link icon next to a title): copies the page URL + #id to the clipboard.
// - On load and on hash change: open any collapsed group around the target and scroll it into view
//   (tag-filter.js wraps year groups in <details> after the browser's own jump, which can shift it).
(function () {
  "use strict";

  // Old entry ids after a citekey rename: old -> new (keeps shared links working).
  var ALIASES = { clark2026exploring: "clark2025exploring" };

  function reveal(scroll) {
    var id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    var t = document.getElementById(id);
    if (!t && ALIASES[id]) {
      t = document.getElementById(ALIASES[id]);
      if (t) { history.replaceState(null, "", "#" + ALIASES[id]); scroll = true; }
    }
    if (!t) return;
    for (var p = t.parentElement; p; p = p.parentElement) {
      if (p.tagName === "DETAILS" && !p.open && !p.classList.contains("sb-more") && !p.classList.contains("sb-related")) p.open = true;
    }
    if (scroll) t.scrollIntoView({ block: "start" });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      ta.remove();
      ok ? resolve() : reject();
    });
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.sb-anchor");
    if (!a) return;
    e.preventDefault();
    var id = a.getAttribute("href").slice(1);
    // clean URL: no ?tag= filter, just page + anchor
    var url = window.location.origin + window.location.pathname + "#" + id;
    copyText(url).then(
      function () {
        var label = a.dataset.label || (a.dataset.label = a.getAttribute("aria-label"));
        a.classList.add("sb-copied");
        a.setAttribute("aria-label", "Link copied");
        setTimeout(function () {
          a.classList.remove("sb-copied");
          a.setAttribute("aria-label", label);
        }, 1600);
      },
      function () {
        window.location.hash = id; // no clipboard: at least put the link in the address bar
      }
    );
  });

  window.addEventListener("hashchange", function () { reveal(true); });
  // after tag-filter.js (deferred, earlier in the page) has built the year groups
  window.addEventListener("load", function () { reveal(true); });
})();
