/* Motor del sitio. No necesitas editar este archivo: el contenido está en content.js */
(function () {
  "use strict";
  var S = window.SITE, L = window.I18N;
  var body = document.body, ROOT = body.dataset.root || "", PAGE = body.dataset.page || "home";

  /* ---------- Idioma ---------- */
  var LANGS = Object.keys(L);
  function getLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && L[q]) { store(q); return q; }
    try { var s = localStorage.getItem("lang"); if (s && L[s]) return s; } catch (e) {}
    return "en";
  }
  function store(l) { try { localStorage.setItem("lang", l); } catch (e) {} }
  var LANG = getLang();
  document.documentElement.lang = LANG;
  function t(k) { return (L[LANG] && L[LANG][k]) || L.en[k] || k; }
  function tx(v) { if (v == null) return ""; if (typeof v === "string") return v; return v[LANG] || v.en || ""; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- Iconos ---------- */
  var IC = {
    play: '<svg viewBox="0 0 24 24"><path d="M6 4l15 8-15 8z"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 6"/></svg>',
    board: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="8" height="7" rx="1"/><rect x="13" y="4" width="8" height="7" rx="1"/><rect x="3" y="13" width="8" height="7" rx="1"/><rect x="13" y="13" width="8" height="7" rx="1"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3H6a1 1 0 00-1 1v16a1 1 0 001 1h12a1 1 0 001-1V8z"/><path d="M14 3v5h5M12 11v6m-3-3l3 3 3-3"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.84-2.05 3.78-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.5-2.25 3.1V21H9z"/></svg>',
    artstation: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M0 17.7l2.1 3.6A2.5 2.5 0 004.3 22.6h13.8l-2.9-4.9zM24 17.7c0-.5-.15-1-.42-1.4L15.5 2.3A2.5 2.5 0 0013.3 1H9l12.6 21.7 2-3.4c.38-.6.4-.9.4-1.6zM12.8 14.9L7.2 5.2l-5.6 9.7z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.2 3.6z"/></svg>',
    vimeo: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.98 6.9c-.1 2.3-1.7 5.5-4.8 9.5-3.2 4.2-5.9 6.2-8.1 6.2-1.4 0-2.5-1.3-3.4-3.8L5.8 12c-.6-2.5-1.3-3.8-2-3.8-.2 0-.7.3-1.6 1L1 8c1-.9 2-1.8 3-2.7 1.4-1.2 2.4-1.8 3-1.9 1.6-.2 2.6 1 3 3.4.4 2.6.7 4.2.9 4.8.5 2.1 1 3.2 1.6 3.2.4 0 1.1-.7 2-2.1.9-1.4 1.4-2.5 1.5-3.3.1-1.2-.4-1.8-1.5-1.8-.5 0-1 .1-1.6.3 1.1-3.5 3.1-5.2 6.1-5.1 2.2.1 3.3 1.5 3.1 4.4z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0115.5 3h-3.1v12.4a2.6 2.6 0 11-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 105 5.7V9.1a7.4 7.4 0 004.3 1.4V7.4a4.3 4.3 0 01-3.3-1.6z"/></svg>'
  };
  var SOC_NAMES = { linkedin: "LinkedIn", artstation: "ArtStation", youtube: "YouTube", vimeo: "Vimeo", instagram: "Instagram", tiktok: "TikTok" };
  function socKey(k) { return k.replace(/\d+$/, ""); }
  function socName(k) { var u = S.social[k], m = u.match(/@([\w.-]+)/); return SOC_NAMES[socKey(k)] + (/\d$/.test(k) && m ? " · @" + m[1] : ""); }

  /* ---------- Páginas ---------- */
  var PAGES = [
    { id: "animation", key: "animation", path: "animation/" },
    { id: "storyboard", key: "storyboard", path: "storyboard/" },
    { id: "concept-art", key: "concept", path: "concept-art/" },
    { id: "backgrounds", key: "backgrounds", path: "backgrounds/" },
    { id: "illustration", key: "illustration", path: "illustration/" }
  ];
  function pageById(id) { for (var i = 0; i < PAGES.length; i++) if (PAGES[i].id === id) return PAGES[i]; }

  /* ---------- Utilidades de medios ---------- */
  function small(u) { return u.replace(/\/(large|original|4k|medium)\//, "/small/").replace(/\.gif$/i, ".jpg"); }
  function big(u) { return u.replace(/\/(small|medium|4k)\//, "/large/"); }
  function parseVideo(url) {
    var m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return { kind: "vimeo", id: m[1], embed: "https://player.vimeo.com/video/" + m[1] + "?autoplay=1&dnt=1&title=0&byline=0&portrait=0" };
    m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    if (m) return { kind: "youtube", id: m[1], embed: "https://www.youtube-nocookie.com/embed/" + m[1] + "?autoplay=1&rel=0&modestbranding=1", thumb: "https://i.ytimg.com/vi/" + m[1] + "/hqdefault.jpg" };
    return null;
  }
  function videoThumb(v, el) {
    if (v.kind === "youtube") { setBg(el, "https://i.ytimg.com/vi/" + v.id + "/maxresdefault.jpg", v.thumb); return; }
    fetch("https://vimeo.com/api/oembed.json?width=1280&url=https://vimeo.com/" + v.id)
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j.thumbnail_url) setBg(el, j.thumbnail_url.replace(/_\d+x\d+/, "_1280x720")); })
      .catch(function () {});
  }
  function setBg(el, url, fallback) {
    var im = new Image();
    im.onload = function () {
      if (fallback && im.naturalWidth <= 120) { setBg(el, fallback); return; }
      if (el.tagName === "IMG") el.src = url; else el.style.backgroundImage = "url('" + url + "')";
    };
    im.onerror = function () { if (fallback) setBg(el, fallback); };
    im.src = url;
  }
  function deckSlide(id, n) { return "https://files.speakerdeck.com/presentations/" + id + "/slide_" + n + ".jpg"; }
  function href(p) { return ROOT + p; }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }

  /* ---------- Header ---------- */
  function header() {
    var links = '<a href="' + href("") + '"' + (PAGE === "home" ? ' class="on"' : "") + ">" + t("nav_home") + "</a>";
    PAGES.forEach(function (p) { links += '<a href="' + href(p.path) + '"' + (PAGE === p.id ? ' class="on"' : "") + ">" + t("nav_" + p.key) + "</a>"; });
    links += '<a href="' + href("contact/") + '"' + (PAGE === "contact" ? ' class="on"' : "") + ">" + t("nav_contact") + "</a>";
    var langs = LANGS.length > 1 ? '<div class="lang" role="group" aria-label="Language">' + LANGS.map(function (l) {
      return '<button data-l="' + l + '" class="' + (l === LANG ? "on" : "") + '" title="' + L[l]._name + '">' + L[l]._label + "</button>";
    }).join("") + "</div>" : "";
    var h = el('<header class="hdr"><div class="wrap"><a class="brand" href="' + href("") + '">Martin Cabrera<span>.</span></a>' +
      '<nav class="nav" id="nav">' + links + langs + '</nav><button class="burger" aria-label="Menu" aria-controls="nav" aria-expanded="false"><i></i></button></div></header>');
    body.prepend(h);
    var nav = h.querySelector(".nav"), bur = h.querySelector(".burger");
    bur.onclick = function () { var o = nav.classList.toggle("open"); bur.setAttribute("aria-expanded", o); body.classList.toggle("noscroll", o); };
    h.querySelectorAll(".lang button").forEach(function (b) {
      b.onclick = function () { store(b.dataset.l); var u = new URL(location.href); u.searchParams.delete("lang"); location.href = u.toString(); };
    });
    function solid() { h.classList.toggle("solid", scrollY > 20 || PAGE !== "home"); }
    addEventListener("scroll", solid, { passive: true }); solid();
  }

  function socialLinks(cls) {
    return Object.keys(S.social).filter(function (k) { return S.social[k]; }).map(function (k) {
      return '<a href="' + esc(S.social[k]) + '" target="_blank" rel="noopener" aria-label="' + esc(socName(k)) + '" class="' + (cls || "") + '">' + IC[socKey(k)] + (cls ? "<span>" + esc(socName(k)) + "</span>" : "") + "</a>";
    }).join("");
  }

  function footer() {
    var f = el('<footer><div class="wrap"><div><div class="kicker">' + t("lets_talk") + '</div><div class="big"><a href="mailto:' + S.email + '">' + S.email + '</a></div></div>' +
      '<div class="soc">' + socialLinks() + '</div><small>© ' + new Date().getFullYear() + " " + esc(S.name) + ". " + t("rights") + "</small></div></footer>");
    body.appendChild(f);
  }

  /* ---------- Visor (lightbox) ---------- */
  var LB = null;
  function buildLB() {
    LB = el('<div class="lb" role="dialog" aria-modal="true">' +
      '<div class="lb-top"><div class="lb-title"><b></b><span></span></div>' +
      '<button class="lb-ic lb-fs" aria-label="' + t("fullscreen") + '" title="' + t("fullscreen") + '">' + IC.full + '</button>' +
      '<button class="lb-ic lb-x" aria-label="' + t("close") + '" title="' + t("close") + '">' + IC.close + "</button></div>" +
      '<div class="lb-stage"><button class="lb-arrow l" aria-label="' + t("prev") + '">' + IC.left + '</button><div class="lb-media"></div>' +
      '<button class="lb-arrow r" aria-label="' + t("next") + '">' + IC.right + "</button></div>" +
      '<div class="lb-bottom"><div class="lb-count"></div><input class="lb-range" type="range" min="1" value="1" hidden><div class="lb-dots"></div></div></div>');
    body.appendChild(LB);
    var media = LB.querySelector(".lb-media");
    media.style.cssText = "width:100%;height:100%;display:flex;align-items:center;justify-content:center";
    LB.querySelector(".lb-x").onclick = function () { closeLB(true); };
    LB.querySelector(".l").onclick = function () { go(-1); };
    LB.querySelector(".r").onclick = function () { go(1); };
    var fs = LB.querySelector(".lb-fs");
    if (!document.fullscreenEnabled && !document.webkitFullscreenEnabled) fs.hidden = true;
    fs.onclick = function () {
      if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else (LB.requestFullscreen || LB.webkitRequestFullscreen).call(LB);
    };
    var range = LB.querySelector(".lb-range");
    range.oninput = function () { show(+range.value - 1); };
    media.addEventListener("click", function (e) { if (e.target === media) closeLB(true); });
    /* deslizar con el dedo */
    var x0 = null, y0 = null;
    media.addEventListener("touchstart", function (e) { if (e.touches.length === 1) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; } }, { passive: true });
    media.addEventListener("touchend", function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      else if (dy > 110 && Math.abs(dy) > Math.abs(dx) * 1.5) closeLB(true);
    }, { passive: true });
    addEventListener("keydown", function (e) {
      if (!LB.classList.contains("open")) return;
      if (e.key === "Escape") closeLB(true); else if (e.key === "ArrowLeft") go(-1); else if (e.key === "ArrowRight") go(1);
    });
    addEventListener("popstate", function () { if (LB.classList.contains("open")) closeLB(false); });
  }
  var cur = { list: [], i: 0 };
  function openLB(list, i, title, sub) {
    if (!LB) buildLB();
    cur = { list: list, i: i || 0 };
    LB.querySelector(".lb-title b").textContent = title || "";
    LB.querySelector(".lb-title span").textContent = sub || "";
    var many = list.length > 1;
    LB.querySelectorAll(".lb-arrow").forEach(function (a) { a.hidden = !many; });
    LB.querySelector(".lb-count").hidden = !many;
    var range = LB.querySelector(".lb-range"), dots = LB.querySelector(".lb-dots");
    range.hidden = list.length <= 20; range.max = list.length;
    dots.innerHTML = many && list.length <= 20 ? list.map(function () { return "<i></i>"; }).join("") : "";
    LB.classList.add("open"); body.classList.add("noscroll");
    history.pushState({ lb: 1 }, "");
    show(cur.i);
    LB.querySelector(".lb-x").focus({ preventScroll: true });
  }
  function closeLB(back) {
    if (!LB) return;
    LB.classList.remove("open"); body.classList.remove("noscroll");
    LB.querySelector(".lb-media").innerHTML = "";
    if (document.fullscreenElement) document.exitFullscreen();
    if (back && history.state && history.state.lb) history.back();
  }
  function go(d) { var n = cur.list.length; if (n < 2) return; show((cur.i + d + n) % n); }
  function show(i) {
    cur.i = i; var it = cur.list[i], media = LB.querySelector(".lb-media");
    if (it.video) {
      media.innerHTML = '<div class="frame"><iframe src="' + it.video + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="video"></iframe></div>';
    } else {
      var img = media.querySelector("img");
      if (!img) { media.innerHTML = '<img alt="">'; img = media.querySelector("img"); }
      img.classList.add("ld");
      var pre = new Image();
      pre.onload = function () { if (cur.i === i) { img.src = it.src; img.classList.remove("ld"); } };
      pre.onerror = pre.onload;
      pre.src = it.src;
      img.alt = (LB.querySelector(".lb-title b").textContent || "") + " " + (i + 1);
      [1, -1, 2].forEach(function (d) { var n = cur.list[(i + d + cur.list.length) % cur.list.length]; if (n && n.src) (new Image()).src = n.src; });
    }
    LB.querySelector(".lb-count").textContent = (i + 1) + " / " + cur.list.length;
    LB.querySelector(".lb-range").value = i + 1;
    LB.querySelectorAll(".lb-dots i").forEach(function (d, k) { d.classList.toggle("on", k === i); });
  }

  /* ---------- Tarjetas de trabajos ---------- */
  function card(it) {
    var title = tx(it.title), text = tx(it.text), client = it.client ? '<div class="cl">' + esc(it.client) + "</div>" : "";
    var thumb = "", badge = "", over = "";
    if (it.type === "video") {
      over = '<span class="play">' + IC.play + "</span>";
    } else if (it.type === "storyboard") {
      thumb = deckSlide(it.speakerdeck, 0);
      badge = '<span class="badge">' + IC.board + it.panels + " " + t("panels") + "</span>";
    } else {
      thumb = small(it.images[0]);
      badge = it.images.length > 1 ? '<span class="badge">' + IC.img + it.images.length + " " + t("images") + "</span>" : "";
    }
    var c = el('<button class="card rv" type="button"><div class="th">' + (thumb ? '<img loading="lazy" decoding="async" alt="' + esc(title) + '" src="' + thumb + '">' : "") +
      over + badge + "</div><div>" + client + "<h3>" + esc(title) + "</h3>" + (text ? "<p>" + esc(text) + "</p>" : "") + "</div></button>");
    if (it.type === "video") {
      var v = parseVideo(it.url), th = c.querySelector(".th");
      var im = document.createElement("img"); im.loading = "lazy"; im.alt = title; th.prepend(im);
      if (v) videoThumb(v, im);
      c.onclick = function () { if (v) openLB([{ video: v.embed }], 0, title, it.client || ""); };
    } else if (it.type === "storyboard") {
      var list = []; for (var k = 0; k < it.panels; k++) list.push({ src: deckSlide(it.speakerdeck, k) });
      c.onclick = function () { openLB(list, 0, title, t("panels") + ": " + it.panels); };
    } else {
      c.onclick = function () { openLB(it.images.map(function (u) { return { src: big(u) }; }), 0, title, it.client || ""); };
    }
    return c;
  }

  function featuredVideo(f) {
    var url = f.url === "REEL" ? S.reel : f.url, v = parseVideo(url);
    if (!v) return "";
    var box = el('<div class="featured rv"><div class="vid" role="button" tabindex="0" aria-label="' + t("play") + '"><span class="play">' + IC.play + "</span></div>" +
      (f.title ? '<div class="meta"><h3>' + esc(tx(f.title)) + "</h3><p>" + esc(tx(f.text)) + "</p></div>" : "") + "</div>");
    var vid = box.querySelector(".vid");
    videoThumb(v, vid);
    function play() { if (vid.classList.contains("playing")) return; vid.classList.add("playing"); vid.innerHTML = '<iframe src="' + v.embed + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="video"></iframe>'; }
    vid.onclick = play; vid.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } };
    return box;
  }

  function cvButton(key) {
    var f = S.cv && S.cv[key]; if (!f) return "";
    return '<a class="btn" href="' + href(f) + '" target="_blank" rel="noopener">' + IC.doc + t("download_cv") + "</a>";
  }

  /* ---------- Render: página de categoría ---------- */
  function renderCategory(main) {
    var p = pageById(PAGE), data = S.pages[PAGE];
    document.title = t("page_" + p.key) + " — " + S.name;
    var head = el('<section class="phead"><div class="wrap"><div class="kicker">' + esc(S.name) + '</div><h1>' + t("page_" + p.key) + "</h1><p>" + t("sub_" + p.key) +
      '</p><div class="btns"><a class="btn primary" href="' + href("contact/") + '">' + IC.mail + t("contact_me") + "</a>" + cvButton(data.cv) + "</div></div></section>");
    main.appendChild(head);
    var wrap = el('<div class="wrap"></div>');
    if (data.featured) wrap.appendChild(featuredVideo(data.featured));
    var grid = el('<div class="grid"></div>');
    data.items.forEach(function (it) { grid.appendChild(card(it)); });
    wrap.appendChild(grid);
    var more = '<div class="sec-h" style="margin-top:40px"><h2>' + t("other_work") + '</h2></div><div class="more">' + PAGES.filter(function (x) { return x.id !== PAGE; }).map(function (x) {
      return '<a class="btn" href="' + href(x.path) + '">' + t("nav_" + x.key) + "</a>";
    }).join("") + '<a class="btn" href="' + href("contact/") + '">' + t("nav_contact") + "</a></div>";
    wrap.appendChild(el("<div>" + more + "</div>"));
    main.appendChild(wrap);
  }

  /* ---------- Render: inicio ---------- */
  function renderHome(main) {
    var heroImg = S.pages.backgrounds.cover;
    var hero = el('<section class="hero"><div class="bg"></div><div class="wrap"><div class="kicker">' + t("hero_kicker") + "</div><h1>" + esc(S.name) + '</h1><p class="roles">' + t("roles") +
      '</p><div class="btns"><button class="btn primary" id="reelBtn">' + IC.play.replace("<svg", '<svg fill="currentColor"') + t("watch_reel") + '</button><a class="btn" href="' + href("contact/") + '">' + IC.mail + t("contact_me") + "</a></div></div></section>");
    setBg(hero.querySelector(".bg"), big(heroImg));
    main.appendChild(hero);
    hero.querySelector("#reelBtn").onclick = function () { var v = parseVideo(S.reel); if (v) openLB([{ video: v.embed }], 0, "Reel", S.name); };

    var cards = PAGES.map(function (p) {
      var d = S.pages[p.id], n = d.items.length;
      return '<a class="rv" href="' + href(p.path) + '"><img loading="lazy" decoding="async" alt="" src="' + small(d.cover) + '"><div class="lbl"><b>' + t("nav_" + p.key) + "</b><span>" + t("view_work") + " →</span></div></a>";
    }).join("");
    main.appendChild(el('<section class="block"><div class="wrap"><div class="sec-h"><h2>' + t("explore") + '</h2></div><div class="disc">' + cards + "</div></div></section>"));

    main.appendChild(el('<section class="block"><div class="wrap about rv"><img loading="lazy" src="' + href("assets/img/martin.webp") + '" alt="' + esc(S.name) + '"><div><div class="kicker">' + t("about") +
      "</div><h2 style=\"margin:10px 0 18px;font-size:clamp(1.6rem,3vw,2.2rem)\">" + esc(S.name) + "</h2><p>" + esc(tx(S.bio)) + '</p><p class="muted">' + esc(tx(S.location)) +
      '</p><div class="btns" style="margin-top:22px"><a class="btn primary" href="' + href("contact/") + '">' + IC.mail + t("contact_me") + "</a></div></div></div></section>"));
    main.appendChild(clientsBlock());
  }

  function clientsBlock() {
    if (!S.clients || !S.clients.length) return document.createTextNode("");
    return el('<section class="block" style="padding-top:24px"><div class="wrap"><div class="sec-h"><h2 style="font-size:1.3rem">' + t("clients") + '</h2></div><div class="clients">' +
      S.clients.map(function (c) { return '<div title="' + esc(c.name) + '"><img loading="lazy" src="' + href(c.logo) + '" alt="' + esc(c.name) + '"></div>'; }).join("") + "</div></div></section>");
  }

  /* ---------- Render: contacto ---------- */
  function renderContact(main) {
    document.title = t("page_contact") + " — " + S.name;
    main.appendChild(el('<section class="phead"><div class="wrap"><div class="kicker">' + esc(S.name) + "</div><h1>" + t("page_contact") + "</h1><p>" + t("sub_contact") + "</p></div></section>"));
    var cvs = [["storyboard", "cv_storyboard"], ["concept", "cv_concept"], ["generalist", "cv_generalist"], ["lead", "cv_lead"]].filter(function (c) { return S.cv[c[0]]; }).map(function (c) {
      return '<a href="' + href(S.cv[c[0]]) + '" target="_blank" rel="noopener">' + IC.doc + t(c[1]) + "</a>";
    }).join("");
    var c = el('<div class="wrap contact"><div><img class="me" src="' + href("assets/img/martin.webp") + '" alt="' + esc(S.name) + '"></div><div>' +
      '<div class="kicker">Email</div><div class="mail"><a href="mailto:' + S.email + '">' + S.email + '</a><button class="btn" id="copyMail">' + t("email_copy") + "</button></div>" +
      '<div class="links">' + socialLinks("x") + "</div>" +
      "<h2>" + t("about") + '</h2><p class="bio">' + esc(tx(S.bio)) + '</p><p class="bio" style="color:var(--muted)">' + esc(tx(S.bio_fun)) + '</p><p class="bio" style="color:var(--muted)">' + esc(tx(S.location)) + "</p>" +
      (cvs ? "<h2>" + t("cv_title") + '</h2><div class="links">' + cvs + "</div>" : "") + "</div></div>");
    main.appendChild(c);
    c.querySelector("#copyMail").onclick = function (e) {
      var b = e.currentTarget;
      (navigator.clipboard ? navigator.clipboard.writeText(S.email) : Promise.reject()).then(function () { b.textContent = t("email_copied"); setTimeout(function () { b.textContent = t("email_copy"); }, 1800); }).catch(function () { location.href = "mailto:" + S.email; });
    };
    main.appendChild(clientsBlock());
  }

  /* ---------- Inicio ---------- */
  header();
  var main = document.createElement("main"); body.appendChild(main);
  if (PAGE === "home") renderHome(main); else if (PAGE === "contact") renderContact(main); else renderCategory(main);
  footer();

  /* aparición suave al hacer scroll */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -6% 0px" }) : null;
  document.querySelectorAll(".rv").forEach(function (n) { io ? io.observe(n) : n.classList.add("in"); });
})();
