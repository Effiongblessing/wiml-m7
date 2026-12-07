/* M7 project page — behaviour. Content lives in index.html; links in site-config.js. */
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || { links: {}, authors: [], affiliations: {} };
  var HOW = "Add this in docs/assets/js/site-config.js";

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function supers(a) { return a.join(","); }

  var ICON = {
    gh: '<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 6.5 12 13l8.5-6.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    web: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
    poster: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="1.6"/></svg>',
    arxiv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 9l8 6M16 9l-8 6" stroke="currentColor" stroke-width="1.6"/></svg>'
  };

  /* A link if the value is set, otherwise a dashed placeholder chip that says what is missing. */
  function linkOrPlaceholder(cls, href, iconKey, label, placeholderLabel) {
    if (href) {
      var ext = /^https?:/.test(href);
      return '<a class="' + cls + '" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + ICON[iconKey] + esc(label) + "</a>";
    }
    return '<span class="' + cls + ' placeholder" title="' + HOW + '">' + ICON[iconKey] + esc(placeholderLabel) + "</span>";
  }

  /* ---------------- hero authors + affiliations ---------------- */
  (function renderHero() {
    var line = document.getElementById("hero-authors");
    var affs = document.getElementById("hero-affs");
    if (line) {
      line.innerHTML = CFG.authors.map(function (a) {
        var href = a.website || (a.github ? "https://github.com/" + a.github.replace(/^@/, "").replace(/^https?:\/\/github\.com\//, "") : "");
        var name = href ? '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(a.name) + "</a>" : '<span class="au">' + esc(a.name) + "</span>";
        return name + "<sup>" + supers(a.aff) + "</sup>";
      }).join(", &ensp;");
    }
    if (affs) {
      affs.innerHTML = Object.keys(CFG.affiliations).map(function (k) {
        return "<span><sup>" + k + "</sup>" + esc(CFG.affiliations[k]) + "</span>";
      }).join(" ");
    }

    var row = document.getElementById("hero-links");
    if (row) {
      var bib = row.querySelector('a[href="#cite"]');
      var L = CFG.links || {};
      var html = linkOrPlaceholder("btn", L.repo, "gh", "Code", "Code · coming soon") +
                 linkOrPlaceholder("btn", L.poster, "poster", "Poster", "Poster · coming soon") +
                 (L.arxiv ? linkOrPlaceholder("btn", L.arxiv, "arxiv", "arXiv", "") : "");
      var tmp = el("div", null, html);
      while (tmp.firstChild) row.insertBefore(tmp.firstChild, bib);
    }
  })();

  /* ---------------- author cards + repo card ---------------- */
  (function renderAuthors() {
    var grid = document.getElementById("author-grid");
    if (grid) {
      grid.innerHTML = CFG.authors.map(function (a) {
        var initials = a.name.split(/\s+/).map(function (w) { return w[0]; }).slice(0, 2).join("");
        var aff = a.aff.map(function (i) { return CFG.affiliations[i]; }).join(" · ");
        var gh = a.github ? (/^https?:/.test(a.github) ? a.github : "https://github.com/" + a.github.replace(/^@/, "")) : "";
        var ghLabel = a.github ? a.github.replace(/^https?:\/\/github\.com\//, "").replace(/^@/, "") : "";
        return '<div class="author-card">' +
          '<div class="author-top"><div class="avatar" aria-hidden="true">' + esc(initials) + "</div>" +
          '<div><div class="author-name">' + esc(a.name) + '</div><div class="author-aff">' + esc(aff) + "</div></div></div>" +
          '<div class="author-links">' +
            linkOrPlaceholder("chip", a.email ? "mailto:" + a.email : "", "mail", a.email || "Email", "email") +
            linkOrPlaceholder("chip", gh, "gh", ghLabel || "GitHub", "GitHub") +
            (a.website ? linkOrPlaceholder("chip", a.website, "web", "Website", "") : "") +
          "</div></div>";
      }).join("");
    }
    var repo = document.getElementById("repo-card");
    if (repo) {
      repo.innerHTML = '<div><h4>Code &amp; results</h4><p>Training code, figures and the full numeric results (tables, gate trajectories, engram metrics).</p></div>' +
        linkOrPlaceholder("btn", (CFG.links || {}).repo, "gh", "View on GitHub", "GitHub repo · link coming soon");
    }
  })();

  /* ---------------- confusion-matrix switcher ---------------- */
  (function cmTabs() {
    var tabs = document.getElementById("cm-tabs");
    if (!tabs) return;
    var a = document.getElementById("cm-nmnist"), b = document.getElementById("cm-shd");
    tabs.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-m]");
      if (!btn) return;
      tabs.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-selected", x === btn ? "true" : "false"); });
      var m = btn.getAttribute("data-m"), label = btn.textContent.trim();
      a.src = "assets/figures/cm_" + m + "_nmnist.png"; a.alt = label + ": N-MNIST confusion matrix";
      b.src = "assets/figures/cm_" + m + "_shd.png";    b.alt = label + ": SHD confusion matrix";
    });
    // preload so switching is instant
    ["ewc", "joint", "m7_noreplay", "m7_replay"].forEach(function (m) {
      ["nmnist", "shd"].forEach(function (d) { var i = new Image(); i.src = "assets/figures/cm_" + m + "_" + d + ".png"; });
    });
  })();

  /* ---------------- interactive t-SNE ---------------- */
  (function tsne() {
    var D = window.TSNE_DATA, canvas = document.getElementById("tsne");
    if (!D || !canvas) return;
    var SHD = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
               "null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun"];
    // Validated categorical slots 1 & 2 (blue, orange); muted neutral for context points.
    var C1 = "#257de0", C2 = "#f47230", MUTE = "#dedbd3", MUTE2 = "#ebe9e3";
    var N = D.x.length, ctx = canvas.getContext("2d");
    var tip = document.getElementById("tsne-tip"), legend = document.getElementById("tsne-legend");
    var modeBox = document.getElementById("tsne-mode"), pairBox = document.getElementById("tsne-pair");
    var state = { mode: "modality", pair: [0, 10], hover: -1 };
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (var i = 0; i < N; i++) {
      if (D.x[i] < minX) minX = D.x[i]; if (D.x[i] > maxX) maxX = D.x[i];
      if (D.y[i] < minY) minY = D.y[i]; if (D.y[i] > maxY) maxY = D.y[i];
    }
    var W = 0, H = 0, px = new Float32Array(N), py = new Float32Array(N);

    function name(i) { return D.m[i] === 0 ? "digit " + D.l[i] : "“" + SHD[D.l[i]] + "” (" + D.l[i] + ")"; }
    function modName(i) { return D.m[i] === 0 ? "N-MNIST · vision" : "SHD · audition"; }

    function style(i) {
      var m = D.m[i], l = D.l[i];
      if (state.mode === "modality") return { c: m === 0 ? C1 : C2, top: true };
      if (state.mode === "nmnist") return m === 0 ? { c: C1, top: true } : { c: MUTE, top: false };
      if (m === 1 && l === state.pair[0]) return { c: C1, top: true };
      if (m === 1 && l === state.pair[1]) return { c: C2, top: true };
      return { c: m === 1 ? MUTE : MUTE2, top: false };
    }

    function layout() {
      var r = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var pad = 18, sx = (W - 2 * pad) / (maxX - minX), sy = (H - 2 * pad) / (maxY - minY), s = Math.min(sx, sy);
      var ox = (W - s * (maxX - minX)) / 2, oy = (H - s * (maxY - minY)) / 2;
      for (var i = 0; i < N; i++) { px[i] = ox + (D.x[i] - minX) * s; py[i] = H - (oy + (D.y[i] - minY) * s); }
      draw();
    }

    function centroid(mod, lab) {
      var xs = [], ys = [];
      for (var i = 0; i < N; i++) if (D.m[i] === mod && D.l[i] === lab) { xs.push(px[i]); ys.push(py[i]); }
      xs.sort(function (a, b) { return a - b; }); ys.sort(function (a, b) { return a - b; });
      return [xs[xs.length >> 1], ys[ys.length >> 1]];
    }
    function label(text, x, y) {
      ctx.font = "600 13px Inter, system-ui, sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.lineWidth = 4; ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.strokeText(text, x, y);
      ctx.fillStyle = "#16191f"; ctx.fillText(text, x, y);
    }

    function dot(i, c, r, ring) {
      ctx.beginPath(); ctx.arc(px[i], py[i], r, 0, 6.2832);
      ctx.fillStyle = c; ctx.fill();
      if (ring) { ctx.lineWidth = ring; ctx.strokeStyle = "#fff"; ctx.stroke(); }
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      var top = [], i;
      for (i = 0; i < N; i++) { var s = style(i); if (s.top) top.push(i); else dot(i, s.c, 2.1, 0); }
      ctx.globalAlpha = state.mode === "modality" ? 0.8 : 0.92;
      var rTop = state.mode === "pair" ? 3.2 : 2.6;
      for (var k = 0; k < top.length; k++) dot(top[k], style(top[k]).c, rTop, 0.6);
      ctx.globalAlpha = 1;
      if (state.mode === "nmnist") for (i = 0; i < 10; i++) { var c = centroid(0, i); label(String(i), c[0] + 14, c[1] - 12); }
      if (state.mode === "pair") {
        var a = centroid(1, state.pair[0]), b = centroid(1, state.pair[1]), up = a[1] <= b[1];
        label(SHD[state.pair[0]], a[0], a[1] + (up ? -20 : 20));
        label(SHD[state.pair[1]], b[0], b[1] + (up ? 20 : -20));
      }
      if (state.hover >= 0) { var h = state.hover; ctx.beginPath(); ctx.arc(px[h], py[h], 6, 0, 6.2832); ctx.lineWidth = 2; ctx.strokeStyle = "#16191f"; ctx.stroke(); }
    }

    function renderLegend() {
      var items;
      if (state.mode === "modality") items = [[C1, "N-MNIST (1,000 pts)"], [C2, "SHD (2,000 pts)"]];
      else if (state.mode === "nmnist") items = [[C1, "N-MNIST, labelled by digit"], [MUTE, "SHD"]];
      else items = [[C1, "“" + SHD[state.pair[0]] + "” (English)"], [C2, "“" + SHD[state.pair[1]] + "” (German)"], [MUTE, "other SHD"], [MUTE2, "N-MNIST"]];
      legend.innerHTML = items.map(function (it) { return '<span><i style="background:' + it[0] + '"></i>' + esc(it[1]) + "</span>"; }).join("");
    }

    function setMode(m) {
      state.mode = m;
      modeBox.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.mode === m ? "true" : "false"); });
      pairBox.hidden = m !== "pair";
      renderLegend(); draw();
    }
    modeBox.addEventListener("click", function (e) { var b = e.target.closest("button[data-mode]"); if (b) setMode(b.dataset.mode); });
    pairBox.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-pair]"); if (!b) return;
      state.pair = b.dataset.pair.split(",").map(Number);
      pairBox.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      renderLegend(); draw();
    });

    canvas.addEventListener("mousemove", function (e) {
      var r = canvas.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
      var best = -1, bd = 144; // 12px hit radius
      for (var i = 0; i < N; i++) { var dx = px[i] - mx, dy = py[i] - my, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } }
      if (best !== state.hover) { state.hover = best; draw(); }
      if (best < 0) { tip.hidden = true; return; }
      tip.hidden = false;
      tip.innerHTML = '<span class="sw" style="background:' + style(best).c + '"></span><b>' + esc(name(best)) + '</b><br><span class="t-mod">' + modName(best) + "</span>";
      var tx = px[best], flip = tx > W - 170;
      tip.style.left = tx + "px"; tip.style.top = py[best] + "px";
      tip.style.transform = flip ? "translate(calc(-100% - 12px), -50%)" : "translate(12px, -50%)";
    });
    canvas.addEventListener("mouseleave", function () { state.hover = -1; tip.hidden = true; draw(); });

    renderLegend();
    if ("ResizeObserver" in window) new ResizeObserver(layout).observe(canvas); else window.addEventListener("resize", layout);
    layout();
  })();

  /* ---------------- figure lightbox ---------------- */
  (function lightbox() {
    var lb = document.getElementById("lightbox"); if (!lb) return;
    var img = lb.querySelector("img"), cap = lb.querySelector(".lb-cap");
    function close() { lb.hidden = true; document.body.style.overflow = ""; }
    document.addEventListener("click", function (e) {
      var t = e.target.closest("img[data-zoom]");
      if (t) {
        img.src = t.currentSrc || t.src; img.alt = t.alt;
        var fc = t.closest("figure") && t.closest("figure").querySelector("figcaption");
        cap.textContent = fc ? fc.textContent : "";
        lb.hidden = false; document.body.style.overflow = "hidden";
      } else if (!lb.hidden && (e.target === lb || e.target === img || e.target.closest(".lb-close"))) close();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) close(); });
  })();

  /* ---------------- copy BibTeX ---------------- */
  (function copyBib() {
    var btn = document.getElementById("copy-bib"), pre = document.getElementById("bibtex");
    if (!btn || !pre) return;
    btn.addEventListener("click", function () {
      var text = pre.innerText;
      var done = function () { btn.textContent = "Copied ✓"; setTimeout(function () { btn.textContent = "Copy"; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () { fallback(); });
      else fallback();
      function fallback() { var r = document.createRange(); r.selectNodeContents(pre); var s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand("copy"); s.removeAllRanges(); done(); }
    });
  })();

  /* ---------------- active nav link ---------------- */
  (function navSpy() {
    if (!("IntersectionObserver" in window)) return;
    var links = {}; document.querySelectorAll(".navlinks a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.toggle("active", k === en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  })();
})();
