/* Neon Sankofa journal — reading progress, table of contents, copy-link,
   and index topic filter/search. No dependencies, no external requests. */
(function () {
  "use strict";

  /* ---------- Reading progress bar (article pages) ---------- */
  var bar = document.querySelector(".read-progress span");
  var article = document.querySelector(".article");
  if (bar && article) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var rect = article.getBoundingClientRect();
      var total = article.offsetHeight - window.innerHeight;
      var done = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      var ratio = total > 0 ? done / total : 0;
      bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ---------- Table of contents (article pages, 3+ H2s) ---------- */
  var toc = document.querySelector(".toc");
  if (toc && article) {
    var heads = article.querySelectorAll("h2");
    if (heads.length >= 3) {
      var list = toc.querySelector("ol");
      var seen = {};
      heads.forEach(function (h) {
        var slug = h.textContent
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
        if (!slug) slug = "section";
        if (seen[slug]) {
          seen[slug] += 1;
          slug = slug + "-" + seen[slug];
        } else {
          seen[slug] = 1;
        }
        if (!h.id) h.id = slug;
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        list.appendChild(li);
      });
      toc.hidden = false;
    }
  }

  /* ---------- Copy link (share row) ---------- */
  document.querySelectorAll("[data-copy-link]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var url = btn.getAttribute("data-copy-link") || window.location.href;
      var done = function () {
        var original = btn.textContent;
        btn.textContent = "Link copied";
        btn.classList.add("copied");
        window.setTimeout(function () {
          btn.textContent = original;
          btn.classList.remove("copied");
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, done);
      } else {
        var ta = document.createElement("textarea");
        ta.value = url;
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
        } catch (e) {
          /* clipboard unavailable; still show feedback */
        }
        document.body.removeChild(ta);
        done();
      }
    });
  });

  /* ---------- Index: topic filter + search ---------- */
  var grid = document.querySelector(".post-grid");
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".post-card"));
    var buttons = Array.prototype.slice.call(
      document.querySelectorAll("[data-filter]")
    );
    var search = document.querySelector("#post-search");
    var status = document.querySelector(".filter-status");
    var empty = document.querySelector(".filter-empty");
    var activeTopic = "all";

    var apply = function () {
      var q = search ? search.value.trim().toLowerCase() : "";
      var shown = 0;
      cards.forEach(function (card) {
        var topic = card.getAttribute("data-topic") || "";
        var haystack = (
          (card.getAttribute("data-search") || "") +
          " " +
          card.textContent
        ).toLowerCase();
        var match =
          (activeTopic === "all" || topic === activeTopic) &&
          (q === "" || haystack.indexOf(q) !== -1);
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (status) {
        status.textContent =
          shown === cards.length
            ? "Showing all " + cards.length + " essays."
            : "Showing " + shown + " of " + cards.length + " essays.";
      }
      if (empty) empty.hidden = shown !== 0;
    };

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeTopic = btn.getAttribute("data-filter") || "all";
        buttons.forEach(function (b) {
          b.setAttribute(
            "aria-pressed",
            b === btn ? "true" : "false"
          );
          b.classList.toggle("is-active", b === btn);
        });
        apply();
      });
    });
    if (search) search.addEventListener("input", apply);

    /* Breadcrumb/topic links can deep-link a filter: index.html?topic=color */
    var params = new URLSearchParams(window.location.search);
    var wanted = params.get("topic");
    if (wanted) {
      buttons.forEach(function (b) {
        if (b.getAttribute("data-filter") === wanted) b.click();
      });
    }
    apply();
  }
})();
