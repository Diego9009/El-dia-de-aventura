/* ============================================================================
   EFFECTS.JS: sound and confetti. No libraries, no audio files needed.
     Sound.play("tap" | "good" | "bad" | "win" | "open")
     Confetti.burst("cinema" | "flowers" | "arcade" | "stars")
   ========================================================================== */
window.reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

window.Sound = (() => {
  let ctx = null, enabled = false, music = null;

  // [frequency in Hz, start in seconds, length in seconds]
  const TUNES = {
    tap:  [[520, 0, 0.05]],
    good: [[587, 0, 0.1], [880, 0.09, 0.16]],
    bad:  [[247, 0, 0.1], [208, 0.1, 0.16]],
    open: [[392, 0, 0.1], [494, 0.08, 0.1], [587, 0.16, 0.1], [784, 0.24, 0.25]],
    win:  [[523, 0, 0.12], [659, 0.11, 0.12], [784, 0.22, 0.12], [1047, 0.33, 0.3], [784, 0.5, 0.12], [1047, 0.62, 0.45]]
  };

  function play(name) {
    if (!enabled || !TUNES[name]) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      TUNES[name].forEach(([freq, at, len]) => {
        const osc = ctx.createOscillator(), vol = ctx.createGain(), t = ctx.currentTime + at;
        osc.type = "triangle";
        osc.frequency.value = freq;
        vol.gain.setValueAtTime(0.0001, t);
        vol.gain.exponentialRampToValueAtTime(0.12, t + 0.015);
        vol.gain.exponentialRampToValueAtTime(0.0001, t + len);
        osc.connect(vol).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + len + 0.02);
      });
    } catch (e) { /* sound is a bonus: never let it stop the adventure */ }
  }

  function setEnabled(on, musicPath) {
    enabled = on;
    if (!musicPath) return;
    if (!music && on) {
      music = new Audio(musicPath);
      music.loop = true;
      music.volume = 0.35;
    }
    // Browsers may refuse until the first tap. It starts on the next toggle.
    if (music) on ? music.play().catch(() => {}) : music.pause();
  }

  return { play, setEnabled, get enabled() { return enabled; } };
})();

window.Confetti = (() => {
  const COLORS = {
    cinema:  ["#F2B544", "#FFF6DC", "#D9364C", "#5C9E70"],
    flowers: ["#F19BAE", "#FFFAF7", "#D9364C", "#86B27C"],
    arcade:  ["#D9364C", "#F6C652", "#FFFCF4", "#5FA3C4"],
    stars:   ["#F9E3A0", "#F6A9B5", "#FFF3E0", "#A9D3E5"]
  };
  const SHAPES = { cinema: "paper", flowers: "petal", arcade: "square", stars: "heart" };
  let canvas, raf = 0, bits = [];

  function draw(c, b) {
    c.save();
    c.translate(b.x, b.y);
    c.rotate(b.turn);
    c.fillStyle = b.color;
    const s = b.size;
    c.beginPath();
    if (b.shape === "petal") c.ellipse(0, 0, s, s * 0.55, 0, 0, 7);
    else if (b.shape === "heart") {
      c.moveTo(0, s * 0.8);
      c.bezierCurveTo(-s * 1.4, -s * 0.2, -s * 0.6, -s * 1.1, 0, -s * 0.35);
      c.bezierCurveTo(s * 0.6, -s * 1.1, s * 1.4, -s * 0.2, 0, s * 0.8);
    } else if (b.shape === "square") c.rect(-s * 0.6, -s * 0.6, s * 1.2, s * 1.2);
    else c.rect(-s, -s * 0.45, s * 2, s * 0.9);
    c.fill();
    c.restore();
  }

  function burst(theme = "flowers", amount = 110) {
    if (reducedMotion()) return;
    cancelAnimationFrame(raf);
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "confetti";
      canvas.setAttribute("aria-hidden", "true");
    }
    document.body.append(canvas);
    const w = (canvas.width = innerWidth), h = (canvas.height = innerHeight);
    const c = canvas.getContext("2d"), colors = COLORS[theme] || COLORS.flowers;
    bits = Array.from({ length: amount }, (_, i) => {
      const left = i % 2 === 0;
      return {
        x: left ? 0 : w, y: h * 0.65,
        vx: (left ? 1 : -1) * (2 + Math.random() * w / 90), vy: -(8 + Math.random() * h / 62),
        size: 5 + Math.random() * 6, turn: Math.random() * 6, spin: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length], shape: SHAPES[theme] || "petal"
      };
    });
    const start = performance.now();
    let last = start;
    (function frame(now) {
      const dt = Math.min(3, Math.max(0, now - last) / 16.7);
      last = now;
      c.clearRect(0, 0, w, h);
      bits.forEach((b) => {
        b.vy += 0.3 * dt; b.vx *= 0.985; b.vy = Math.min(b.vy, 4.5);
        b.x += b.vx * dt; b.y += b.vy * dt; b.turn += b.spin * dt;
        draw(c, b);
      });
      bits = bits.filter((b) => b.y < h + 20);
      if (bits.length && now - start < 8000) raf = requestAnimationFrame(frame);
      else canvas.remove();
    })(start);
  }
  return { burst };
})();
