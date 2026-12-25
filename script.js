/* ============================================================================
   SCRIPT.JS: progress, navigation and screens
   You normally don't need to edit this file. All the content is in config.js.

     1. Helpers          4. Screens (home, map, chapter, gift, ending, secret)
     2. Progress         5. Admin panel
     3. Navigation       6. Start
   ========================================================================== */
(() => {
  "use strict";
  const C = window.ADVENTURE;
  const view = document.getElementById("view");

  /* ==========================================================================
     1. HELPERS
     ======================================================================== */
  const cap = (s) => { const t = plain(s); return t.charAt(0).toUpperCase() + t.slice(1); };
  /** Fills in {her} and {him}. */
  function plain(s) {
    return String(s ?? "").replaceAll("{her}", C.people.her).replaceAll("{him}", C.people.him);
  }
  /** Same, and makes it safe to insert as HTML. */
  const text = (s) => plain(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  /** An image that can never look broken: the drawing stays until (and unless)
      the photo has really loaded. */
  function picture(src, alt, fallback) {
    if (!src) return `<span class="picture">${fallback}</span>`;
    return `<span class="picture is-loading">${fallback}<img src="${text(src)}" alt="${text(alt)}" data-picture></span>`;
  }
  function watchPictures(root) {
    root.querySelectorAll("img[data-picture]").forEach((img) => {
      img.removeAttribute("data-picture");
      const box = img.parentElement;
      const ok = () => { box.classList.remove("is-loading"); box.classList.add("is-loaded"); };
      const fail = () => { box.classList.remove("is-loading"); img.remove(); };
      if (img.complete) img.naturalWidth ? ok() : fail();
      else { img.onload = ok; img.onerror = fail; }
    });
  }
  // Challenges add content as they go, so watch for new pictures everywhere.
  new MutationObserver(() => watchPictures(view)).observe(view, { childList: true, subtree: true });

  let toastTimer;
  function toast(message) {
    const el = document.getElementById("toast");
    el.textContent = message;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-on"), 3200);
  }

  /* ==========================================================================
     2. PROGRESS (saved in this browser with localStorage)
     ======================================================================== */
  const total = C.chapters.length;
  const fresh = () => ({
    started: false,
    completed: [],     // chapter numbers she has finished
    unlocked: [],      // chapters opened by hand from the admin panel
    opened: [],        // gifts already unwrapped
    codes: [],         // chapters whose start code was entered
    begun: [],         // chapters she has started
    step: {},          // chapter number -> current challenge
    early: false,      // opened before time from the admin panel
    sound: !!C.audio.startEnabled
  });
  let storageWorks = true;
  let state = load();

  function load() {
    const base = fresh();
    try {
      const saved = JSON.parse(localStorage.getItem(C.storageKey));
      if (saved && typeof saved === "object") {
        for (const k of Object.keys(base)) if (k in saved && Array.isArray(saved[k]) === Array.isArray(base[k]) && typeof saved[k] === typeof base[k] && saved[k]) base[k] = saved[k];
        if (saved.sound === false) base.sound = false;
      }
    } catch (e) { /* damaged or blocked storage: start clean */ }
    return base;
  }
  function save() {
    try { localStorage.setItem(C.storageKey, JSON.stringify(state)); storageWorks = true; }
    catch (e) { storageWorks = false; }
  }
  const add = (key, n) => { if (!state[key].includes(n)) state[key].push(n); };
  const drop = (key, n) => { state[key] = state[key].filter((x) => x !== n); };

  const isDone = (n) => state.completed.includes(n);
  /* The optional side quest uses the word "extra" where chapters use a number. */
  const SIDE = "extra", Q = C.sideQuest;
  const hasBegun = (n) => isDone(n) || state.begun.includes(n) || (state.step[n] || 0) > 0;
  const idOf = (v) => (v === SIDE ? SIDE : Number(v));
  const nameOf = (n) => (n === SIDE ? "Misión secundaria" : `Capítulo ${n}`);
  const status = (n) => n === SIDE
    ? isDone(SIDE) ? "completed" : state.unlocked.includes(SIDE) || (isDone(Q.after) && !hasBegun(Q.before)) ? "available" : "locked"
    : isDone(n) ? "completed" : n === 1 || isDone(n - 1) || state.unlocked.includes(n) ? "available" : "locked";
  const chapter = (n) => (n === SIDE ? Q : C.chapters[n - 1]);
  const stepOf = (n) => Math.min(state.step[n] || 0, chapter(n).challenges.length);
  const letters = () => C.chapters.map((ch, i) => (isDone(i + 1) ? ch.letter : ""));

  function complete(n) {
    add("completed", n);
    state.step[n] = 0;     // ready to be replayed
    state.started = true;
    save();
  }

  /* ==========================================================================
     3. NAVIGATION: every screen has an address (#/map, #/chapter/2...)
     ======================================================================== */
  const go = (hash) => { location.hash === hash ? render() : (location.hash = hash); };
  let held = "";           // address she can't leave for now (see kit.hold)
  let cleanup = null;      // stops timers of the current challenge
  let previewing = 0;      // gift opened from the admin panel
  let justUnlocked = 0;    // chapter whose card is celebrated on the map
  let renderId = 0;

  function route() {
    const [name = "", arg = "", extra = ""] = location.hash.replace(/^#\/?/, "").split("/").map((s) => { try { return decodeURIComponent(s); } catch (e) { return s; } });
    const n = idOf(arg), valid = n === SIDE ? !!Q : Number.isInteger(n) && n >= 1 && n <= total;
    if (name !== "gift") previewing = 0;
    if (name === "admin") return { theme: "paper", draw: drawAdmin, back: "#/map" };
    if (timeLeft() > 0 && !state.early && !(name === "gift" && previewing === n)) return { theme: "stars", draw: drawCountdown };
    if (name === "map") return { theme: "paper", draw: drawMap };
    if (name === "secret") return { theme: "stars", draw: () => drawSecret(arg), back: state.started ? "#/map" : "#/" };
    if (name === "chapter" && valid) {
      if (status(n) === "locked") return blocked(n);
      return { theme: chapter(n).theme, draw: () => drawChapter(n, extra), back: "#/map" };
    }
    if (name === "gift" && valid) {
      if (!isDone(n) && previewing !== n) return blocked(n);
      return { theme: chapter(n).theme, draw: () => drawGift(n), back: previewing ? "#/admin" : "#/map" };
    }
    if (name === "ending") {
      if (!isDone(total)) return blocked(total);
      return { theme: "stars", draw: drawEnding, back: "#/map" };
    }
    return { theme: "paper", draw: drawHome };
  }
  function blocked(n) {
    toast(n === SIDE && status(n) === "locked" ? (hasBegun(Q.before) ? "La misión secundaria ya se cerró." : "Esa misión todavía no aparece.")
      : status(n) === "locked" ? "Ese capítulo todavía está cerrado." : "Primero hay que terminar ese capítulo.");
    history.replaceState(null, "", "#/map");
    return { theme: "paper", draw: drawMap };
  }

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let currentTheme = "paper";

  /** Loops the song that config.js gives to this screen. */
  let asked = false;       // did the new screen choose a song?
  const playSong = (path) => { asked = true; Sound.music(path, C.audio.volume); };
  const song = (screen) => playSong((C.audio.music || {})[screen]);

  async function render() {
    // Back button while a challenge holds her: stay exactly where she was.
    if (held && location.hash !== held) return history.pushState(null, "", held);
    held = "";
    const id = ++renderId;
    const next = route();
    const wipe = document.getElementById("wipe");
    // Changing worlds closes and opens a coloured curtain.
    const curtain = next.theme !== currentTheme && !reducedMotion();
    if (curtain) {
      wipe.className = `wipe theme-${next.theme} is-closing`;
      await wait(380);
      if (id !== renderId) return;
    }
    if (cleanup) cleanup();
    cleanup = null;
    currentTheme = next.theme;
    document.body.className = "theme-" + next.theme;
    const back = document.getElementById("back");
    back.hidden = !next.back;
    back.href = next.back || "#/map";
    back.innerHTML = `${Art.icon("back")}<span>${next.back === "#/admin" ? "Admin" : next.back === "#/" ? "Inicio" : "Mapa"}</span>`;
    view.className = "";
    document.body.style.removeProperty("--backdrop");
    window.scrollTo(0, 0);
    asked = false;
    next.draw();
    if (!asked) playSong("");
    view.focus({ preventScroll: true });
    document.querySelector("meta[name=theme-color]").content =
      getComputedStyle(document.body).getPropertyValue("--paper").trim();
    if (curtain) {
      wipe.classList.replace("is-closing", "is-opening");
      setTimeout(() => { if (id === renderId) wipe.className = "wipe"; }, 480);
    } else wipe.className = "wipe";
  }

  function paint(name, html) {
    view.className = "screen screen--" + name;
    view.innerHTML = html;
    watchPictures(view);
  }
  const on = (sel, fn) => view.querySelectorAll(sel).forEach((el) => (el.onclick = () => fn(el)));

  /* ==========================================================================
     4. SCREENS
     ======================================================================== */

  /* ---------- Countdown until the opening time ---------- */
  const opensAt = Date.parse((C.opening || {}).at || "");
  function timeLeft() { return opensAt ? opensAt - Date.now() : 0; }   // no date = already open

  function drawCountdown() {
    const o = C.opening, sameDay = new Date().toDateString() === new Date(opensAt).toDateString();
    document.body.classList.add("is-waiting");
    paint("countdown", `
      <div class="countdown__art">${picture(o.image, "", Art.gift())}</div>
      <h1>${text(o.title)}</h1>
      <p class="lead">${text(sameDay ? o.messageToday : o.message)}</p>
      <div class="countdown" role="timer" aria-live="off"></div>
      <p class="note">${text(o.note)}</p>`);
    const box = view.querySelector(".countdown");
    const tick = () => {
      const left = Math.ceil(timeLeft() / 1000);
      // Loading again also brings any last-minute change to the site.
      if (left <= 0) { clearInterval(timer); location.reload(); return; }
      const days = Math.floor(left / 86400);
      const parts = [[Math.floor(left / 3600) % 24, "horas"], [Math.floor(left / 60) % 60, "minutos"], [left % 60, "segundos"]];
      if (days) parts.unshift([days, days === 1 ? "día" : "días"]);
      box.innerHTML = parts.map(([n, label]) => `<div><b>${String(n).padStart(2, "0")}</b><span>${label}</span></div>`).join("");
    };
    const timer = setInterval(tick, 1000);
    tick();
    cleanup = () => clearInterval(timer);
  }

  /* ---------- Home ---------- */
  let coverSeen = false;
  /** Phones block music until the first touch, so she opens the page with one. */
  function drawCover() {
    const c = C.home.cover;
    paint("cover", `
      <button type="button" class="cover">
        <span class="cover__art">${picture(c.image, "", Art.gift())}</span>
        <span class="cover__text">${text(c.text)}</span>
        <span class="btn btn--big">${text(c.button)}</span>
      </button>`);
    on(".cover", () => { coverSeen = true; drawHome(); view.focus({ preventScroll: true }); });
  }

  function drawHome() {
    song("home");
    if (C.home.cover && state.sound && !coverSeen) return drawCover();
    paint("home", `
      <div class="home__art ${C.home.image ? "home__art--photo" : ""}">
        ${C.home.image ? picture(C.home.image, "", Art.puppy("wave")) : Art.puppy("wave") + Art.ladybug()}
      </div>
      <div class="home__text">
        <h1>${text(C.home.title)}</h1>
        <div class="note-paper">
          <p class="note-paper__hello">${text(C.home.greeting)}</p>
          <p>${text(C.home.message)}</p>
        </div>
        <button type="button" class="btn btn--big" data-start>${text(state.started ? C.home.continueButton : C.home.startButton)}</button>
      </div>`);
    on("[data-start]", () => { state.started = true; save(); Sound.play("open"); go("#/map"); });
  }

  /* ---------- Map: the four keepsakes ---------- */
  function drawMap() {
    song("map");
    if (C.map.background) {
      document.body.classList.add("has-backdrop");
      document.body.style.setProperty("--backdrop", `url("${encodeURI(new URL(C.map.background, document.baseURI).href)}")`);
    }
    const doneCount = C.chapters.filter((_, i) => isDone(i + 1)).length, all = isDone(total);
    const card = (n) => {
      const ch = chapter(n), st = status(n), steps = ch.challenges.length, at = st === "completed" ? steps : stepOf(n);
      const giftWaiting = st === "completed" && !state.opened.includes(n);
      const label = { locked: "Cerrado", available: at ? "En curso" : "Disponible", completed: "Completado" }[st];
      const main =
        st === "locked" ? `<button type="button" class="btn btn--quiet" data-locked="${n}">${Art.icon("lock")} Todavía no</button>`
        : giftWaiting ? `<a class="btn" href="#/gift/${n}">Abrir tu regalo</a>`
        : st === "completed" ? `<a class="btn" href="#/gift/${n}">Ver tu regalo</a><button type="button" class="btn btn--quiet" data-replay="${n}">Repetir</button>`
        : `<a class="btn" href="#/chapter/${n}">${at ? "Continuar" : "Entrar"}</a>`;
      return `
        <li class="keepsake keepsake--${ch.theme} theme-${ch.theme} is-${st} ${n === SIDE ? "" : n % 2 ? "is-odd" : "is-even"} ${justUnlocked === n ? "is-new" : ""}" id="card-${n}">
          <article class="keepsake__shape">
            <div class="keepsake__scene">${picture(ch.image, "", Art.scene(ch.theme))}
              ${st === "locked" ? `<span class="padlock">${Art.icon("lock")}</span>` : ""}</div>
            <div class="keepsake__body">
              <p class="keepsake__top"><span>${nameOf(n)}</span><span class="status">${st === "completed" ? Art.icon("check") : ""}${label}</span></p>
              <h2>${text(ch.title)}</h2>
              <p>${text(ch.teaser)}</p>
              ${meter(ch.theme, at, steps)}
              <div class="row">${main}</div>
            </div>
          </article>
        </li>`;
    };
    const cards = C.chapters.map((_, i) =>
      card(i + 1) + (Q && i + 1 === Q.after && status(SIDE) !== "locked" ? card(SIDE) : "")).join("");

    paint("map", `
      <header class="map__head">
        <div><h1>${text(C.map.title)}</h1><p>${text(all ? C.map.finished : C.map.intro)}</p></div>
        <div class="map__progress">
          <div class="letters letters--small" role="img" aria-label="${doneCount} de ${total} capítulos completados">
            ${C.chapters.map((ch, i) => `<span class="${isDone(i + 1) ? "" : "is-empty"}">${isDone(i + 1) ? (ch.letter ? text(ch.letter) : Art.icon("heart")) : "?"}</span>`).join("")}
          </div>
          <p>${doneCount} de ${total} capítulos</p>
        </div>
      </header>
      ${all ? `<p class="center"><a class="btn btn--big" href="#/ending">${text(C.ending.openButton)}</a></p>` : ""}
      <ol class="trail">${cards}</ol>`);

    on("[data-locked]", (b) => {
      const card = document.getElementById("card-" + b.dataset.locked);
      card.classList.remove("wobble"); void card.offsetWidth; card.classList.add("wobble");
      Sound.play("bad");
      toast(`Se abre cuando termines el capítulo ${b.dataset.locked - 1}.`);
    });
    on("[data-replay]", (b) => { state.step[b.dataset.replay] = 0; save(); go("#/chapter/" + b.dataset.replay + "/repetir"); });

    if (justUnlocked) {
      const card = document.getElementById("card-" + justUnlocked);
      justUnlocked = 0;
      if (card) setTimeout(() => {
        card.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
        Sound.play("open");
      }, 450);
    }
  }

  /** Progress drawn with something from each chapter's world. */
  function meter(theme, at, steps) {
    const shape = { cinema: "ticket", flowers: "flower", arcade: "pad", stars: "star", snack: "icecream" }[theme] || "heart";
    return `<div class="meter" role="img" aria-label="${at} de ${steps} retos completados">${Array.from({ length: steps }, (_, i) => `<span class="${i < at ? "is-on" : ""}">${Art.icon(shape)}</span>`).join("")}</div>`;
  }

  /* ---------- Chapter ---------- */
  function drawChapter(n, extra) {
    const ch = chapter(n);
    playSong(ch.music);
    const replay = extra === "repetir";
    // Finished but the gift is still wrapped: take her straight to it.
    if (isDone(n) && !state.opened.includes(n) && !replay) { history.replaceState(null, "", "#/gift/" + n); return render(); }

    const same = (a, b) => a.trim().toLowerCase() === String(b).trim().toLowerCase();
    if (ch.startCode && extra && same(extra, ch.startCode)) { add("codes", n); save(); }
    const needsCode = ch.startCode && !state.codes.includes(n) && !isDone(n);

    if (stepOf(n) > 0 && !isDone(n)) return drawChallenge(n);

    paint("intro", `
      <div class="intro__scene">${picture(ch.image, "", Art.scene(ch.theme))}</div>
      <div class="intro__text">
        <p class="keepsake__top"><span>${nameOf(n)}</span></p>
        <h1>${text(ch.title)}</h1>
        <p class="lead">${text(ch.intro)}</p>
        ${Q && n === Q.before && status(SIDE) === "available" ? `<p class="last-call">Si empiezas este capítulo, se cierra la misión secundaria. <a href="#/chapter/${SIDE}">Ir a la misión</a></p>` : ""}
        ${needsCode ? `
          <form class="secret-form" autocomplete="off"><label for="start-code">Pídele a ${text(C.people.him)} la palabra para empezar</label>
          <input id="start-code" type="text" autocapitalize="none" autocomplete="off" spellcheck="false"><button class="btn">Empezar</button></form>
          <p class="feedback" role="status"></p>`
        : `<button type="button" class="btn btn--big" data-begin>${n === SIDE ? "Empezar la misión" : "Empezar el capítulo"}</button>`}
      </div>`);
    const begin = () => { add("begun", n); save(); Sound.play("open"); drawChallenge(n); window.scrollTo(0, 0); };
    on("[data-begin]", begin);
    const form = view.querySelector("form");
    if (form) form.onsubmit = (e) => {
      e.preventDefault();
      if (same(form.querySelector("input").value, ch.startCode)) { add("codes", n); save(); begin(); }
      else { Sound.play("bad"); view.querySelector(".feedback").textContent = "Esa no es la palabra. Pídela otra vez."; }
    };
  }

  function drawChallenge(n) {
    if (cleanup) cleanup();
    cleanup = null;
    const ch = chapter(n), at = stepOf(n), cfg = ch.challenges[at];
    if (!cfg) return celebrate(n);
    playSong(cfg.music || ch.music);

    paint("challenge", `
      <header class="challenge__head">
        ${meter(ch.theme, at, ch.challenges.length)}
        <h1 tabindex="-1">${text(cfg.title)}</h1>
        <p>${text(cfg.instructions)}</p>
      </header>
      <section class="challenge challenge--${text(cfg.type)}"></section>
      <div class="success" role="status"></div>`);

    const root = view.querySelector(".challenge"), success = view.querySelector(".success");
    let finished = false;
    const done = (message) => {
      if (finished) return;
      finished = true;
      const last = at === ch.challenges.length - 1;
      // Saved straight away: closing the phone here loses nothing.
      if (last) complete(n); else { state.step[n] = at + 1; save(); }
      const next = () => { last ? celebrate(n) : drawChallenge(n); window.scrollTo(0, 0); };
      if (message === null) return next();
      if (!Sound.busy) Sound.play("win");
      view.querySelector(".meter").children[at].classList.add("is-on", "is-new");
      success.innerHTML = `<p>${text(message || "¡Reto superado!")}</p><button type="button" class="btn">${last ? (n === SIDE ? "Terminar la misión" : "Terminar el capítulo") : "Siguiente reto"}</button>`;
      const btn = success.querySelector("button");
      btn.onclick = next;
      btn.focus({ preventScroll: true });
      success.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "nearest" });
    };
    const run = Challenges[cfg.type];
    if (!run) { root.innerHTML = `<p class="note">Este reto está en preparación.</p>`; console.warn("Unknown challenge type:", cfg.type); return done("Seguimos adelante."); }
    cleanup = run(root, cfg, done, { text, plain, cap, picture, letters, hold: (on) => { held = on ? location.hash : ""; }, chapters: () => C.chapters.filter((_, i) => i + 1 < n) }) || null;
    view.querySelector("h1").focus({ preventScroll: true });
  }

  function celebrate(n) {
    if (cleanup) cleanup();
    cleanup = null;
    const ch = chapter(n), art = ch.celebrationImage || C.celebrationImage;
    song("celebrate");
    paint("celebrate", `
      <div class="celebrate__art ${art ? "celebrate__art--photo" : ""}">${art ? picture(art, "", Art.puppy("cheer")) : Art.puppy("cheer") + Art.ladybug()}</div>
      <h1 tabindex="-1">¡${nameOf(n)} ${n === SIDE ? "completada" : "completado"}!</h1>
      <p class="lead">${text(ch.celebration)}</p>
      ${ch.letter ? `<div class="earned"><div class="letters"><span>${text(ch.letter)}</span></div><p>Ganaste una letra. Guárdala para el final.</p></div>` : ""}
      <a class="btn btn--big" href="#/gift/${n}">Ver tu recompensa</a>`);
    Confetti.burst(ch.theme);
    Sound.play("win");
    view.querySelector("h1").focus({ preventScroll: true });
  }

  /** Places to choose from, printed on a coupon. */
  function directory(d) {
    const url = QR.resolve(d.url || "");
    return `<div class="directory"><h2>${text(d.title)}</h2>
      ${d.groups.map((g) => `<h3>${text(g.name)}</h3><ul>${g.places.map((p) => `<li class="${p === d.favorite ? "is-favorite" : ""}">${p === d.favorite ? Art.icon("heart") : ""}${text(p)}</li>`).join("")}</ul>`).join("")}
      ${url ? `<a class="btn btn--second" href="${text(url)}" target="_blank" rel="noopener">${text(d.linkLabel || "Ver directorio")}</a>` : ""}</div>`;
  }

  /* ---------- Gift reveal: one component for every reward ---------- */
  function drawGift(n) {
    song("gift");
    const ch = chapter(n), gift = ch.gift, preview = previewing === n;
    const ticket = gift.style === "ticket";
    if (!preview && state.opened.includes(n)) return revealed(false);
    let taps = 0;
    const need = 3;
    const asks = ["Tócalo tres veces para abrirlo", "Otra vez…", "Una más…"];
    paint("gift", `
      <h1 tabindex="-1">${nameOf(n)}: tu recompensa</h1>
      <p class="lead">${text(gift.wrapped)}</p>
      <button type="button" class="wrapped" aria-label="Abrir el regalo">${ticket ? Art.icon("envelope", "big-envelope") : Art.gift()}</button>
      <p class="feedback" role="status">${asks[0]}</p>`);
    on(".wrapped", (box) => {
      if (taps >= need) return;
      taps++;
      box.classList.remove("wobble"); void box.offsetWidth; box.classList.add("wobble");
      if (taps < need) { Sound.play("tap"); view.querySelector(".feedback").textContent = asks[taps]; return; }
      box.classList.add("is-open");
      Sound.play("win");
      const id = renderId;
      setTimeout(() => { if (id === renderId) revealed(true); }, reducedMotion() ? 0 : 750);
    });

    function revealed(party) {
      if (!preview) { add("opened", n); save(); }
      const last = n === total;
      // The side quest has just appeared: that is what she sees first.
      const upNext = Q && n === Q.after && status(SIDE) === "available" ? SIDE : n === SIDE ? 0 : n + 1;
      const next = preview ? `<a class="btn btn--big" href="#/admin">Volver al panel</a>`
        : last ? `<a class="btn btn--big" href="#/ending">${text(C.ending.openButton)}</a>`
        : `<button type="button" class="btn btn--big" data-next>${n === SIDE || isDone(n + 1) || !party ? "Volver al mapa" : upNext === SIDE ? "Descubrir qué sigue" : `Descubrir el capítulo ${n + 1}`}</button>`;
      const t = gift.ticket || {};
      const body = ticket ? `
        <article class="cinema-ticket ${party ? "is-arriving" : ""}">
          <div class="cinema-ticket__main">
            ${gift.photo ? `<div class="gift-photo">${picture(gift.photo, gift.name, Art.scene("cinema"))}</div>` : ""}
            <p>${text(t.heading || "Boleto para dos")}</p><h1 tabindex="-1">${text(gift.name)}</h1>
            <p class="cinema-ticket__msg">${text(gift.message)}</p>
            <dl>${(t.rows || [["Lugar", t.place], ["Día", t.date], ["Asiento", t.seat]]).map(([k, v]) => `<div><dt>${text(k)}</dt><dd>${text(v)}</dd></div>`).join("")}</dl>
          </div>
          <div class="cinema-ticket__stub">${gift.directory ? directory(gift.directory) : ""}<div data-qr></div></div>
        </article>` : `
        <article class="gift-card ${party ? "is-arriving" : ""}">
          <div class="gift-photo">${picture(gift.photo, gift.name, Art.gift())}</div>
          <h1 tabindex="-1">${text(gift.name)}</h1>
          <p class="lead">${text(gift.message)}</p>
          ${gift.qr ? "<div data-qr></div>" : ""}
        </article>`;
      paint("gift", `${body}
        ${gift.clue ? `<aside class="clue"><h2>Pista para encontrarlo</h2><p>${text(gift.clue)}</p></aside>` : ""}
        ${next}`);
      const qr = view.querySelector("[data-qr]");
      if (qr) gift.qr ? QR.mount(qr, { url: gift.qr.url, caption: plain(gift.qr.caption), linkLabel: plain(gift.qr.linkLabel), fileName: "capitulo-" + n }) : qr.remove();
      on("[data-next]", () => { justUnlocked = party && upNext && !isDone(upNext) ? upNext : 0; go("#/map"); });
      if (party) { Confetti.burst(ch.theme, 80); view.querySelector("h1").focus({ preventScroll: true }); }
      window.scrollTo(0, 0);
    }
  }

  /* ---------- Ending and letter ---------- */
  function drawEnding() {
    const e = C.ending;
    song("ending");
    paint("ending", `
      <div class="ending__sky">${heartOfStars()}
        <div class="ending__art">${e.art ? picture(e.art, "", Art.puppy("wave")) : Art.puppy("wave") + Art.ladybug()}</div></div>
      <h1>${text(e.headline)}</h1>
      <article class="letter">
        <p class="letter__hello">${text(e.letterGreeting)}</p>
        ${e.letter.map((p) => `<p>${text(p)}</p>`).join("")}
        <p class="letter__sign">${text(e.signature)}</p>
      </article>
      ${e.photo || e.photos.length ? `<div class="album">
        ${e.photo ? `<figure class="polaroid">${picture(e.photo, plain(e.photoCaption), Art.icon("heart"))}<figcaption class="polaroid__caption">${text(e.photoCaption)}</figcaption></figure>` : ""}
        ${e.photos.map((p) => `<figure class="polaroid">${picture(p, "", Art.icon("heart"))}</figure>`).join("")}</div>` : ""}
      <a class="btn btn--quiet" href="#/map">Volver al mapa</a>`);
    Confetti.burst("stars", 130);
    Sound.play("win");
  }
  function heartOfStars() {
    const at = (t) => [
      50 + 16 * Math.sin(t) ** 3 * 2.8,
      46 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 2.8
    ];
    // Walk along the outline and drop a star every few steps, evenly spaced.
    const stars = [];
    let last = null;
    for (let t = 0; t < 2 * Math.PI - 0.08; t += 0.01) {
      const p = at(t);
      if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) >= 8.6) stars.push((last = p));
    }
    return `<div class="star-heart" aria-hidden="true">${stars.map(([x, y], i) =>
      `<i style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--i:${i}"></i>`).join("")}</div>`;
  }

  /* ---------- Hidden messages opened with a QR code ---------- */
  function drawSecret(key) {
    const s = Object.hasOwn(C.secrets, key) ? C.secrets[key] : null;
    paint("secret", s ? `
      ${s.image ? `<div class="gift-photo">${picture(s.image, "", Art.icon("envelope"))}</div>` : Art.icon("envelope", "big-envelope")}
      <article class="letter"><h1>${text(s.title)}</h1><p>${text(s.message)}</p></article>`
      : `${Art.icon("moon", "big-envelope")}<article class="letter"><h1>Aquí no hay mensaje</h1><p>Revisa que el código sea el correcto o vuelve al mapa.</p></article>`);
  }

  /* ==========================================================================
     5. ADMIN PANEL: open with #/admin or five quick taps on the footer paw
     ======================================================================== */
  function drawAdmin() {
    const stamp = { locked: "Locked", available: "Available", completed: "Completed" };
    paint("admin", `
      <h1>Admin panel</h1>
      <p>Everything here changes only this browser on this device.${storageWorks ? "" : " <b>Warning: this browser is blocking storage, so progress will be lost when the page closes. Leave private mode.</b>"}</p>
      ${timeLeft() > 0 ? `<section><h2>Opening time</h2>
        <p>${state.early ? "This device is open early. Everyone else still sees the countdown." : "The site is showing the countdown until " + new Date(opensAt).toLocaleString("en-US", { dateStyle: "long", timeStyle: "short" }) + "."}</p>
        <button type="button" class="btn btn--small" data-early>${state.early ? "Show the countdown again" : "Open early on this device"}</button></section>` : ""}
      <section><h2>Chapters</h2>
        ${C.chapters.map((_, i) => i + 1).concat(Q ? SIDE : []).map((n) => { const ch = chapter(n), st = status(n); return `
          <div class="admin-row"><h3>${n === SIDE ? "Side quest" : n}. ${text(ch.title)}</h3><p>${stamp[st]}${st === "available" ? `, challenge ${stepOf(n) + 1} of ${ch.challenges.length}` : ""}</p>
            <div class="row">
              ${st === "locked" ? `<button type="button" class="btn btn--small" data-act="unlock" data-n="${n}">Unlock</button>` : ""}
              ${st === "available" ? `<button type="button" class="btn btn--small" data-act="skip" data-n="${n}">Skip current challenge</button>` : ""}
              ${st !== "completed" ? `<button type="button" class="btn btn--small btn--quiet" data-act="complete" data-n="${n}">Mark as completed</button>` : `<button type="button" class="btn btn--small btn--quiet" data-act="reopen" data-n="${n}">Mark as not completed</button>`}
              <button type="button" class="btn btn--small btn--quiet" data-act="preview" data-n="${n}">Preview gift</button>
            </div></div>`; }).join("")}
      </section>
      <section><h2>Checklist before the big day</h2><ul class="checklist"><li>Checking…</li></ul></section>
      <section><h2>Make a QR code</h2>
        <form class="secret-form" data-qr-form><label for="qr-url">Address, or one of your hidden messages</label>
          <input id="qr-url" list="qr-list" value="#/secret/${text(Object.keys(C.secrets)[0] || "")}" autocapitalize="none" spellcheck="false">
          <datalist id="qr-list">${Object.keys(C.secrets).map((k) => `<option value="#/secret/${text(k)}">`).join("")}${C.chapters.map((ch, i) => `<option value="#/chapter/${i + 1}${ch.startCode ? "/" + encodeURIComponent(ch.startCode) : ""}">`).join("")}</datalist>
          <button class="btn btn--small">Create code</button></form>
        <div data-qr-out></div></section>
      <section><h2>Start over</h2><p>Erases all progress on this device. Do this on her phone after testing.</p>
        <button type="button" class="btn btn--danger" data-reset>Reset the entire adventure</button></section>
      <p><a class="btn btn--quiet" href="#/map">Back to the adventure</a></p>`);

    on("[data-early]", () => { state.early = !state.early; save(); drawAdmin(); toast("Saved"); });
    on("[data-act]", (b) => {
      const n = idOf(b.dataset.n);
      const act = {
        unlock: () => add("unlocked", n),
        skip: () => { const s = stepOf(n) + 1; if (s >= chapter(n).challenges.length) complete(n); else state.step[n] = s; },
        complete: () => complete(n),
        reopen: () => { drop("completed", n); drop("opened", n); drop("codes", n); drop("begun", n); state.step[n] = 0; }
      }[b.dataset.act];
      if (b.dataset.act === "preview") { previewing = n; return go("#/gift/" + n); }
      const y = scrollY;
      state.started = true;
      act(); save(); drawAdmin(); scrollTo(0, y); toast("Saved");
    });

    // Two taps instead of a browser pop-up, so it can't happen by accident.
    on("[data-reset]", (b) => {
      if (!b.dataset.sure) {
        b.dataset.sure = "1"; b.textContent = "Tap again to erase everything";
        setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = "Reset the entire adventure"; } }, 4000);
        return;
      }
      try { localStorage.removeItem(C.storageKey); } catch (e) { /* nothing stored */ }
      state = fresh();
      setSound(state.sound);
      go("#/");
      toast("Adventure reset");
    });

    const form = view.querySelector("[data-qr-form]");
    form.onsubmit = (e) => { e.preventDefault(); QR.mount(view.querySelector("[data-qr-out]"), { url: form.querySelector("input").value.trim(), linkLabel: "Test the link", fileName: "qr" }); };

    const list = view.querySelector(".checklist");
    review().then((items) => {
      if (!list.isConnected) return;
      list.innerHTML = items.length ? "" : "<li>All set. Have a wonderful day.</li>";
      items.forEach((t) => { const li = document.createElement("li"); li.textContent = t; list.append(li); });
    });
  }

  /** Looks through config.js for things that are missing or mistyped. */
  async function review() {
    const out = [], images = [];
    const img = (src, where) => { if (src) images.push([src, where]); };
    if (location.protocol === "file:") out.push("You are opening the file directly. QR codes only work once the site is online.");
    img(C.home.image, "home.image"); img(C.home.cover && C.home.cover.image, "home.cover"); img(C.map.background, "map.background"); img(C.opening && C.opening.image, "opening.image"); img(C.ending.art, "ending.art"); img(C.celebrationImage, "celebrationImage"); img(C.ending.photo, "ending.photo");
    C.ending.photos.forEach((p) => img(p, "ending.photos"));
    Object.entries(C.secrets).forEach(([k, s]) => img(s.image, "secrets." + k));
    C.chapters.concat(Q || []).forEach((ch, i) => {
      const at = ch === Q ? "Side quest" : `Chapter ${i + 1}`;
      img(ch.image, at + " image"); img(ch.celebrationImage, at + " celebrationImage"); img(ch.gift.photo, at + " gift photo"); img(ch.recap && ch.recap.photo, at + " recap photo");
      if (["Tu regalo sorpresa", "La última sorpresa"].includes(ch.gift.name)) out.push(`${at}: the gift still has its temporary name.`);
      if (!ch.gift.photo && ch.gift.style !== "ticket") out.push(`${at}: no gift photo yet (a drawing is shown).`);
      if (ch.gift.qr && ch.gift.qr.url.startsWith("#/secret/") && !Object.hasOwn(C.secrets, ch.gift.qr.url.slice(9))) out.push(`${at}: the QR points to a hidden message that doesn't exist.`);
      ch.challenges.forEach((c, j) => {
        const where = `${at}, challenge ${j + 1}`;
        if (!Challenges[c.type]) out.push(`${where}: unknown type "${c.type}".`);
        (c.questions || []).forEach((q, k) => {
          if (q.answer !== "any" && !q.options.includes(q.answer)) out.push(`${where}, question ${k + 1}: the answer doesn't match any option, so it can't be solved.`);
          img(q.image, where); (q.clues || []).filter((x) => /[/.]/.test(x)).forEach((x) => img(x, where));
        });
        img(c.image, where);
        (c.pairs || []).forEach((p) => img(p.image, where));
        if (c.type === "match" && c.pairs.some((p) => !p.image)) out.push(`${where}: some photos are still drawings.`);
      });
    });
    const bad = await Promise.all(images.map(([src, where]) => new Promise((r) => {
      const im = new Image();
      im.onload = () => r(null);
      im.onerror = () => r(`${where}: can't find "${src}". Check the folder, spelling and capitals.`);
      im.src = src;
    })));
    return bad.filter(Boolean).concat(out);
  }

  /* ==========================================================================
     6. START
     ======================================================================== */
  const soundBtn = document.getElementById("sound");
  function setSound(enabled) {
    state.sound = enabled;
    Sound.setEnabled(enabled);
    soundBtn.innerHTML = Art.icon(enabled ? "soundOn" : "soundOff");
    soundBtn.setAttribute("aria-pressed", enabled);
    soundBtn.setAttribute("aria-label", "Sonido");
    soundBtn.title = enabled ? "Silenciar" : "Activar sonido";
  }
  soundBtn.onclick = () => { setSound(!state.sound); save(); Sound.play("good"); };
  Sound.addClips(C.audio.clips);
  setSound(state.sound);

  const paw = document.getElementById("paw");
  paw.innerHTML = Art.icon("paw");
  let pawTaps = [];
  paw.onclick = () => {
    const now = Date.now();
    pawTaps = pawTaps.filter((t) => now - t < 2500).concat(now);
    if (pawTaps.length >= 5) { pawTaps = []; go("#/admin"); }
  };

  document.querySelector(".skip-link").onclick = (e) => { e.preventDefault(); view.focus(); };
  document.title = plain(C.home.title);
  addEventListener("hashchange", render);
  // Wait briefly for the handwriting font so the title doesn't jump.
  Promise.race([document.fonts ? document.fonts.load('40px "Gochi Hand"') : null, wait(1200)]).catch(() => {}).then(render);
})();
