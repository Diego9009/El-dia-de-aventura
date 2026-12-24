/* ============================================================================
   CHALLENGES.JS: every type of challenge you can use in config.js

   Each one is a function: Challenges.typeName = (root, cfg, done, kit) => {...}
     root   the empty element to draw in
     cfg    the challenge block from config.js
     done   call done("message") when she completes it
     kit    helpers: text() cleans text and fills in names, picture() makes a
            safe image, letters() returns the letters she has earned, hold()
            keeps her on this screen until it is called with false
   It may return a function that cleans up timers when she leaves the screen.
   To invent a new type, add a function here and use its name in config.js.
   ========================================================================== */
window.Challenges = {};
{
  const $ = (root, sel) => root.querySelector(sel);
  const $$ = (root, sel) => [...root.querySelectorAll(sel)];
  const shuffle = (list) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  /** Capitals, accents and spaces never matter in typed answers. */
  const normalize = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "").toUpperCase();
  const wobble = (el) => { el.classList.remove("wobble"); void el.offsetWidth; el.classList.add("wobble"); };
  const isPath = (s) => /[/.]/.test(s);

  /* ---------- Quiz ---------- */
  Challenges.quiz = (root, cfg, done, kit) => {
    let index = 0;
    const sounds = { good: "good", bad: "bad", ...cfg.sounds };
    const draw = () => {
      const q = cfg.questions[index];
      const strip = q.clues && q.clues.length
        ? `<div class="filmstrip" role="img" aria-label="Pistas visuales">${q.clues.map((c) =>
            `<div class="frame">${isPath(c) ? kit.picture(c, "", Art.icon("film")) : `<span>${kit.text(c)}</span>`}</div>`).join("")}</div>`
        : "";
      root.innerHTML = `
        ${cfg.questions.length > 1 ? `<p class="count">Pregunta ${index + 1} de ${cfg.questions.length}</p>` : ""}
        ${strip}${q.image ? `<div class="quiz-photo">${kit.picture(q.image, "", Art.icon("camera"))}</div>` : ""}
        <h3 tabindex="-1">${kit.text(q.question)}</h3>
        <div class="options">${q.options.map((o, i) => `<button type="button" class="option" data-i="${i}">${kit.text(o)}</button>`).join("")}</div>
        <p class="feedback" role="status"></p><div class="after"></div>`;
      if (index) $(root, "h3").focus({ preventScroll: true });

      $$(root, ".option").forEach((btn) => (btn.onclick = () => {
        const chosen = q.options[+btn.dataset.i];
        if (q.answer !== "any" && chosen !== q.answer) {
          btn.disabled = true;
          btn.classList.add("is-wrong");
          wobble(btn);
          Sound.play(sounds.bad);
          $(root, ".feedback").textContent = kit.plain(q.hint || "Casi. Prueba con otra.");
          return;
        }
        Sound.play(sounds.good);
        $$(root, ".option").forEach((b) => (b.disabled = true));
        btn.classList.add("is-right");
        const last = index === cfg.questions.length - 1;
        if (last) return done(q.success || "¡Correcto!");
        $(root, ".feedback").textContent = kit.plain(q.success || "¡Correcto!");
        $(root, ".after").innerHTML = `<button type="button" class="btn">Siguiente pregunta</button>`;
        const next = $(root, ".after button");
        next.onclick = () => { index++; draw(); };
        next.focus({ preventScroll: true });
      }));
    };
    draw();
  };

  /* ---------- Flashlight: hidden objects ---------- */
  Challenges.flashlight = (root, cfg, done, kit) => {
    // Well-spread places (in %), so objects never overlap or touch the edges.
    const spots = shuffle([[20, 18], [74, 14], [48, 34], [18, 52], [80, 48], [42, 66], [76, 78], [18, 84]]);
    const items = cfg.items.slice(0, spots.length);
    let found = 0;
    root.innerHTML = `
      <div class="jungle">
        <div class="jungle__scene">${kit.picture(cfg.image, "", Art.jungle())}</div>
        ${items.map((it, i) => `<button type="button" class="hidden-item" data-i="${i}" style="left:${spots[i][0]}%;top:${spots[i][1]}%;--turn:${(i * 37) % 50 - 25}deg" aria-label="Objeto escondido ${i + 1}">${Art.icon(it.icon)}</button>`).join("")}
        <div class="jungle__dark"></div>
      </div>
      <ul class="backpack" aria-label="Objetos por encontrar">${items.map((it) => `<li>${Art.icon(it.icon)}<span></span></li>`).join("")}</ul>
      <p class="feedback" role="status"></p>`;
    items.forEach((it, i) => ($$(root, ".backpack span")[i].textContent = it.name));
    const stage = $(root, ".jungle");
    const aim = (x, y) => { stage.style.setProperty("--x", x + "px"); stage.style.setProperty("--y", y + "px"); };
    const follow = (e) => { const r = stage.getBoundingClientRect(); aim(e.clientX - r.left, e.clientY - r.top); };
    stage.addEventListener("pointermove", follow);
    stage.addEventListener("pointerdown", follow);

    $$(root, ".hidden-item").forEach((btn) => {
      btn.onfocus = () => aim(btn.offsetLeft, btn.offsetTop);
      btn.onclick = () => {
        if (btn.classList.contains("is-found")) return;
        btn.classList.add("is-found");
        btn.setAttribute("aria-disabled", "true");
        const it = items[+btn.dataset.i];
        btn.setAttribute("aria-label", it.name);
        $$(root, ".backpack li")[+btn.dataset.i].classList.add("is-found");
        Sound.play("good");
        found++;
        $(root, ".feedback").textContent = `${it.name}: ${found} de ${items.length}`;
        if (found === items.length) { stage.classList.add("is-lit"); done(cfg.success); }
      };
    });
    // If she is still looking after a while, the missing objects start to glow.
    const help = setTimeout(() => {
      stage.classList.add("is-helping");
      if (found < items.length) $(root, ".feedback").textContent = "Mira bien: algo brilla entre las hojas.";
    }, 30000);
    return () => clearTimeout(help);
  };

  /* ---------- This or that ---------- */
  Challenges.thisOrThat = (root, cfg, done, kit) => {
    let index = 0, timer = 0;
    const picks = [];
    const draw = () => {
      const r = cfg.rounds[index];
      root.innerHTML = `
        <p class="count">Ronda ${index + 1} de ${cfg.rounds.length}</p>
        <div class="reel"><h3 tabindex="-1">${kit.text(r.question)}</h3>
          <div class="reel__stage"></div></div>
        <p class="feedback" role="status"></p><div class="after"></div>`;
      if (index) $(root, "h3").focus({ preventScroll: true });
      const stage = $(root, ".reel__stage");
      const choices = () => {
        stage.innerHTML = `<div class="duel">${r.options.map((o, i) => `<button type="button" class="duel__side" data-i="${i}">${Art.icon(i ? "star" : "heart")}<b>${kit.text(kit.cap(o))}</b></button>`).join("")}</div>`;
        const only = r.onlyAnswer ? r.options.indexOf(r.onlyAnswer) : -1;
        let tries = 0;
        const grow = () => {
          // Each try makes the right one bigger; the fourth covers the screen.
          tries++;
          kit.hold(true);
          Sound.play(r.wrongSound || "bad");
          const big = $$(stage, "button")[only], duel = $(stage, ".duel");
          if (tries < 4) {
            const sizes = [`${[1, 2, 4, 8][tries]}fr`, "minmax(52px, 1fr)"];
            duel.style.gridTemplateColumns = (only ? sizes.reverse() : sizes).join(" ");
            big.style.setProperty("--grow", 1 + tries * 0.35);
          } else {
            $$(stage, "button").forEach((x) => (x.hidden = x !== big));
            big.classList.add("is-everything");
            document.body.classList.add("no-scroll");
          }
          big.focus({ preventScroll: true });
        };
        $$(stage, "button").forEach((b) => (b.onclick = () => {
          if (only >= 0 && +b.dataset.i !== only) return grow();
          b.classList.remove("is-everything");
          document.body.classList.remove("no-scroll");
          kit.hold(false);
          picks.push(r.options[+b.dataset.i]);
          $$(stage, "button").forEach((x) => (x.disabled = true));
          b.classList.add("is-picked");
          Sound.play(cfg.sound || "good");
          if (index === cfg.rounds.length - 1) return done(r.reaction || cfg.success);
          $(root, ".feedback").textContent = kit.plain(r.reaction || "Anotado.");
          $(root, ".after").innerHTML = `<button type="button" class="btn">Siguiente ronda</button>`;
          $(root, ".after button").onclick = () => { index++; draw(); };
        }));
      };
      if (!cfg.countdown) return choices();
      stage.innerHTML = `<button type="button" class="btn">Empezar la cuenta</button>`;
      $(stage, "button").onclick = () => {
        let n = cfg.countdown;
        const tick = () => {
          if (n === 0) {
            stage.innerHTML = `<p class="big-count">¡Señalen!</p>`;
            Sound.play("open");
            timer = setTimeout(choices, 1300);
            return;
          }
          stage.innerHTML = `<p class="big-count" role="timer">${n}</p>`;
          Sound.play("tap");
          n--;
          timer = setTimeout(tick, 900);
        };
        tick();
      };
    };
    draw();
    return () => { clearTimeout(timer); document.body.classList.remove("no-scroll"); };
  };

  /* ---------- Match photographs and captions ---------- */
  Challenges.match = (root, cfg, done, kit) => {
    const photos = shuffle(cfg.pairs.map((_, i) => i)), captions = shuffle(cfg.pairs.map((_, i) => i));
    let photo = null, caption = null, solved = 0;
    root.innerHTML = `
      <div class="photos">${photos.map((i, n) => `<button type="button" class="polaroid" data-i="${i}" aria-pressed="false" aria-label="Foto ${n + 1}">${kit.picture(cfg.pairs[i].image, "", Art.icon(cfg.pairs[i].art || "heart"))}</button>`).join("")}</div>
      <div class="captions">${captions.map((i) => `<button type="button" class="option" data-i="${i}" aria-pressed="false">${kit.text(cfg.pairs[i].text)}</button>`).join("")}</div>
      <p class="feedback" role="status">Elige una foto para empezar.</p>`;
    const say = (t) => ($(root, ".feedback").textContent = t);
    const pick = (btn, group) => {
      $$(root, group).forEach((b) => { b.classList.toggle("is-picked", b === btn); b.setAttribute("aria-pressed", b === btn); });
    };
    const check = () => {
      if (!photo || !caption) return say(photo ? "Ahora elige su frase." : "Ahora elige su foto.");
      const a = photo, b = caption, ok = a.dataset.i === b.dataset.i;
      pick(null, ".polaroid"); pick(null, ".captions .option");
      photo = caption = null;
      if (!ok) { Sound.play("bad"); wobble(a); wobble(b); return say("Esa historia es de otra foto."); }
      Sound.play("good");
      [a, b].forEach((el) => { el.disabled = true; el.classList.add("is-right"); });
      a.setAttribute("aria-label", kit.plain(cfg.pairs[+a.dataset.i].text));
      a.insertAdjacentHTML("beforeend", `<span class="polaroid__caption">${kit.text(cfg.pairs[+a.dataset.i].text)}</span>`);
      b.hidden = true;
      solved++;
      say(`${solved} de ${cfg.pairs.length}`);
      if (solved === cfg.pairs.length) done(cfg.success);
    };
    $$(root, ".polaroid").forEach((b) => (b.onclick = () => { photo = b; pick(b, ".polaroid"); Sound.play("tap"); check(); }));
    $$(root, ".captions .option").forEach((b) => (b.onclick = () => { caption = b; pick(b, ".captions .option"); Sound.play("tap"); check(); }));
  };

  /* ---------- Something to do together ---------- */
  Challenges.together = (root, cfg, done, kit) => {
    const total = cfg.timer || 0;
    let raf = 0;
    root.innerHTML = `
      <div class="ring" style="--done:0"><div class="ring__hole">${Art.icon(cfg.icon || "heart")}<b class="ring__time" role="timer">${total ? total + " s" : ""}</b></div></div>
      <div class="stack">
        ${total ? `<button type="button" class="btn" data-start>Iniciar el tiempo</button>` : ""}
        <button type="button" class="btn ${total ? "btn--quiet" : ""}" data-done>${kit.text(total ? "Ya lo hicimos" : cfg.doneButton || "¡Listo!")}</button>
      </div>`;
    const start = $(root, "[data-start]"), finish = $(root, "[data-done]");
    finish.onclick = () => { clearInterval(raf); done(cfg.success); };
    if (start) start.onclick = () => {
      clearInterval(raf);
      const t0 = Date.now();
      start.textContent = "Reiniciar el tiempo";
      finish.hidden = true;
      Sound.play("tap");
      raf = setInterval(() => {
        const left = Math.max(0, total - (Date.now() - t0) / 1000);
        $(root, ".ring").style.setProperty("--done", 1 - left / total);
        $(root, ".ring__time").textContent = Math.ceil(left) + " s";
        if (left > 0) return;
        clearInterval(raf);
        Sound.play("win");
        start.hidden = true;
        finish.hidden = false;
        finish.classList.remove("btn--quiet");
        finish.textContent = kit.plain(cfg.doneButton || "¡Lo logramos!");
        finish.focus({ preventScroll: true });
      }, 100);
    };
    return () => clearInterval(raf);
  };

  /* ---------- Secret word ---------- */
  Challenges.code = (root, cfg, done, kit) => {
    const answers = [].concat(cfg.answer).map(normalize), hints = cfg.hints || [];
    let used = 0;
    root.innerHTML = `
      ${cfg.showLetters ? `<div class="letters" aria-label="Letras ganadas">${kit.letters().map((l) => `<span class="${l ? "" : "is-empty"}">${kit.text(l || "?")}</span>`).join("")}</div>` : ""}
      <form class="secret-form" autocomplete="off">
        <label for="secret-word">Escribe la palabra</label>
        <input id="secret-word" type="text" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done">
        <button class="btn">Probar la palabra</button>
      </form>
      <p class="feedback" role="status"></p>
      ${hints.length ? `<button type="button" class="link-btn" data-hint>Dame una pista</button>` : ""}`;
    const input = $(root, "input"), say = (t) => ($(root, ".feedback").textContent = t);
    const hintBtn = $(root, "[data-hint]");
    if (hintBtn) hintBtn.onclick = () => {
      say(kit.plain(hints[used]));
      used = (used + 1) % hints.length;
      hintBtn.textContent = "Otra pista";
    };
    $(root, "form").onsubmit = (e) => {
      e.preventDefault();
      if (!input.value.trim()) { input.focus(); return say("Escribe una palabra primero."); }
      if (answers.includes(normalize(input.value))) {
        input.disabled = true;
        $(root, "form button").disabled = true;
        if (hintBtn) hintBtn.hidden = true;
        say("");
        Sound.play("good");
        return done(cfg.success);
      }
      Sound.play("bad");
      wobble(input);
      input.select();
      say(hints.length ? "Esa no es. Puedes pedir una pista." : "Esa no es. Inténtalo de nuevo.");
    };
  };

  /* ---------- Catch the hearts ---------- */
  Challenges.arcade = (root, cfg, done) => {
    const goal = cfg.goal || 12, maxLives = cfg.lives || 3, W = 320, H = 400;
    root.innerHTML = `
      <div class="console">
        <div class="hud"><span>Corazones <b data-score>0</b> de ${goal}</span><span>Vidas <b data-lives>${maxLives}</b></span></div>
        <div class="screen"><canvas aria-label="Juego: mueve la canasta para atrapar corazones" role="img"></canvas>
          <div class="screen__cover"><p></p><button type="button" class="btn">Jugar</button></div></div>
        <div class="controls"><button type="button" data-dir="-1" aria-label="Mover a la izquierda">${Art.icon("back")}</button><button type="button" data-dir="1" aria-label="Mover a la derecha">${Art.icon("back", "flip")}</button></div>
      </div>
      <p class="feedback" role="status">Arrastra el dedo, usa los botones o las flechas del teclado.</p>`;
    const canvas = $(root, "canvas"), c = canvas.getContext("2d"), cover = $(root, ".screen__cover");
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = W * dpr; canvas.height = H * dpr; c.scale(dpr, dpr);
    const sprite = (name) => {
      const img = new Image();
      img.src = "data:image/svg+xml," + encodeURIComponent(Art.icon(name).replace("<svg ", '<svg width="128" height="128" '));
      return img;
    };
    const art = { heart: sprite("heart"), cloud: sprite("cloud"), basket: sprite("basket") };
    const paint = (img, x, y, s) => { if (img.complete && img.naturalWidth) c.drawImage(img, x - s / 2, y - s / 2, s, s); };
    let x = W / 2, target = W / 2, dir = 0, drops = [], score = 0, lives = maxLives, losses = 0;
    let running = false, last = 0, wait = 0, raf = 0;

    const hud = () => { $(root, "[data-score]").textContent = score; $(root, "[data-lives]").textContent = lives; };
    const scenery = () => {
      c.fillStyle = "#BFE3F2"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#E4F4FA";
      for (let i = 0; i < 26; i++) c.fillRect((i * 97) % W, (i * 61) % H, 6, 6);
      c.fillStyle = "#5E8A5C"; c.fillRect(0, H - 14, W, 14);
    };
    const stop = (text, label) => {
      running = false;
      cancelAnimationFrame(raf);
      $(cover, "p").textContent = text;
      $(cover, "button").textContent = label;
      cover.hidden = false;
      $(cover, "button").focus({ preventScroll: true });
    };
    const frame = (now) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (dir) target = x + dir * 40;
      target = Math.max(30, Math.min(W - 30, target));
      x += (target - x) * Math.min(1, dt * (dir ? 8 : 18));
      wait -= dt;
      if (wait <= 0) {
        // After two defeats the clouds go away, so nobody gets stuck here.
        const cloud = losses < 2 && Math.random() < 0.3;
        drops.push({ cloud, x: 30 + Math.random() * (W - 60), y: -20, v: (cloud ? 120 : 105) + score * 4 });
        wait = 0.75 - Math.min(0.25, score * 0.02);
      }
      scenery();
      drops = drops.filter((d) => {
        d.y += d.v * dt;
        if (Math.abs(d.x - x) < 36 && d.y > H - 66 && d.y < H - 24) {
          if (d.cloud) { lives--; Sound.play("bad"); } else { score++; Sound.play("tap"); }
          hud();
          return false;
        }
        paint(d.cloud ? art.cloud : art.heart, d.x, d.y, d.cloud ? 46 : 36);
        return d.y < H + 30;
      });
      paint(art.basket, x, H - 38, 62);
      if (score >= goal) { running = false; return done(cfg.success); }
      if (lives <= 0) {
        losses++;
        return stop(losses >= 2 ? "Las nubes se fueron. Ahora solo llueven corazones." : "¡Casi! Esa nube salió de la nada.", "Otra partida");
      }
      raf = requestAnimationFrame(frame);
    };
    $(cover, "button").onclick = () => {
      if (lives <= 0 || !score) { score = 0; lives = maxLives; }
      drops = []; wait = 0.3; hud();
      cover.hidden = true;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const drag = (e) => { const r = canvas.getBoundingClientRect(); target = ((e.clientX - r.left) / r.width) * W; };
    canvas.addEventListener("pointermove", drag);
    canvas.addEventListener("pointerdown", drag);
    $$(root, ".controls button").forEach((b) => {
      b.onpointerdown = (e) => { e.preventDefault(); dir = +b.dataset.dir; };
      b.onpointerup = b.onpointerleave = b.onpointercancel = () => (dir = 0);
      b.onclick = (e) => { if (!e.detail) target = x + b.dataset.dir * 60; };  // keyboard and screen readers
    });
    const key = (e) => {
      const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (!d || !running) return;
      e.preventDefault();
      if (e.type === "keydown") dir = d; else if (dir === d) dir = 0;
    };
    const hide = () => { if (document.hidden && running) stop("Pausa. Aquí te espero.", "Seguir"); };
    addEventListener("keydown", key); addEventListener("keyup", key);
    document.addEventListener("visibilitychange", hide);
    scenery();
    art.basket.onload = () => { if (!running) paint(art.basket, x, H - 38, 62); };
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      removeEventListener("keydown", key); removeEventListener("keyup", key);
      document.removeEventListener("visibilitychange", hide);
    };
  };

  /* ---------- Scoreboard for a real competition ---------- */
  Challenges.versus = (root, cfg, done, kit) => {
    const need = cfg.winsNeeded || 2, score = [0, 0], names = cfg.players.map(kit.cap);
    const photo = cfg.image ? `<div class="versus-photo">${kit.picture(cfg.image, "", Art.icon("trophy"))}</div>` : "";
    let bet = null;
    const predict = () => {
      root.innerHTML = `${photo}<h3>${kit.text(cfg.prediction)}</h3>
        <div class="duel">${names.map((n, i) => `<button type="button" class="duel__side" data-i="${i}">${Art.icon(i ? "star" : "heart")}<b>${kit.text(n)}</b></button>`).join("")}</div>`;
      $$(root, "button").forEach((b) => (b.onclick = () => { bet = +b.dataset.i; Sound.play("tap"); board(); }));
    };
    const board = () => {
      const winner = score.findIndex((s) => s >= need);
      root.innerHTML = `
        ${photo}<h3 tabindex="-1">${kit.text(cfg.game)}</h3>
        <div class="scoreboard">${names.map((n, i) => `
          <div class="player ${winner === i ? "is-winner" : ""}"><b>${kit.text(n)}</b>
            <span class="wins" role="img" aria-label="${score[i]} de ${need} victorias">${Array.from({ length: need }, (_, k) => `<span class="${k < score[i] ? "is-on" : ""}">${Art.icon("trophy")}</span>`).join("")}</span>
            ${winner < 0 ? `<button type="button" class="btn btn--small" data-win="${i}">${need === 1 ? "Ganó la partida" : "Ganó esta ronda"}</button>` : ""}</div>`).join("")}</div>
        <p class="feedback" role="status"></p>
        ${winner < 0 && score[0] + score[1] ? `<button type="button" class="link-btn" data-undo>Corregir marcador</button>` : ""}`;
      $$(root, "[data-win]").forEach((b) => (b.onclick = () => { score[+b.dataset.win]++; Sound.play("good"); board(); }));
      const undo = $(root, "[data-undo]");
      if (undo) undo.onclick = () => { score[0] = score[1] = 0; board(); };
      if (winner >= 0) {
        if (bet !== null) $(root, ".feedback").textContent = bet === winner ? "Acertaste el pronóstico." : "El pronóstico falló.";
        done((cfg.winMessages || [])[winner] || "¡Qué partida!");
      }
    };
    cfg.prediction ? predict() : board();
  };

  /* ---------- Recap of the day ---------- */
  Challenges.recap = (root, cfg, done, kit) => {
    const pages = kit.chapters().filter((ch) => ch.recap && ch.recap.text);
    root.innerHTML = `
      <ol class="recap">${pages.map((ch) => `<li class="polaroid theme-${ch.theme}">${kit.picture(ch.recap.photo || ch.gift.photo, "", Art.scene(ch.theme))}
        <div><h3>${kit.text(ch.title)}</h3><p>${kit.text(ch.recap.text)}</p></div></li>`).join("")}</ol>
      <button type="button" class="btn">${kit.text(cfg.button || "Continuar")}</button>`;
    $(root, ":scope > .btn").onclick = () => done(null);
  };

  /* ---------- Join the stars ---------- */
  Challenges.constellation = (root, cfg, done) => {
    const N = 10;
    const pts = Array.from({ length: N }, (_, i) => {
      const t = (i / N) * 2 * Math.PI;
      const x = 16 * Math.sin(t) ** 3, y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      return [50 + x * 2.5, 45 - y * 2.55];
    });
    root.innerHTML = `
      <div class="sky"><svg viewBox="0 0 100 100" aria-hidden="true"><polyline points=""/></svg>
        ${pts.map(([x, y], i) => `<button type="button" style="left:${x}%;top:${y}%" aria-label="Estrella ${i + 1}">${Art.icon("star")}<b>${i + 1}</b></button>`).join("")}</div>
      <p class="feedback" role="status"></p>`;
    const line = $(root, "polyline"), stars = $$(root, ".sky button");
    let next = 0;
    const mark = () => stars.forEach((s, i) => s.classList.toggle("is-next", i === next));
    mark();
    stars.forEach((s, i) => (s.onclick = () => {
      if (i < next) return;
      if (i !== next) { wobble(s); Sound.play("bad"); $(root, ".feedback").textContent = `Busca la estrella ${next + 1}.`; return; }
      s.classList.add("is-on");
      next++;
      Sound.play("tap");
      line.setAttribute("points", pts.slice(0, next).concat(next === N ? [pts[0]] : []).map((p) => p.join(",")).join(" "));
      $(root, ".feedback").textContent = "";
      mark();
      if (next === N) { $(root, ".sky").classList.add("is-complete"); done(cfg.success); }
    }));
  };
}
