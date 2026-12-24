/* ============================================================================
   QR.JS: reusable QR code component
     QR.mount(element, { url, caption, linkLabel, fileName })
   Draws the code and adds three buttons: open the link, download, print.
   Library: /vendor/qrcode.js (qrcode-generator 2.0.4, MIT), stored locally.
   If the library is missing, the link and a copy button are shown instead.
   ========================================================================== */
window.QR = (() => {
  /** Turns "#/secret/x" or "page.html" into a full address; blocks odd protocols. */
  function resolve(url) {
    try {
      const full = new URL(url, location.href.split("#")[0]);
      return ["http:", "https:", "file:"].includes(full.protocol) ? full.href : "";
    } catch (e) { return ""; }
  }

  function toCanvas(text, size = 720) {
    const code = qrcode(0, "M");              // 0 = smallest version that fits
    code.addData(text, "Byte");
    code.make();
    const count = code.getModuleCount(), quiet = 4;
    const cell = Math.floor(size / (count + quiet * 2));
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = cell * (count + quiet * 2);
    const c = canvas.getContext("2d");
    c.fillStyle = "#fff";
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.fillStyle = "#241A1C";
    for (let y = 0; y < count; y++)
      for (let x = 0; x < count; x++)
        if (code.isDark(y, x)) c.fillRect((x + quiet) * cell, (y + quiet) * cell, cell, cell);
    return canvas;
  }

  function print(canvas, caption) {
    const sheet = document.createElement("div");
    sheet.className = "print-sheet";
    const img = new Image();
    img.alt = "";
    const text = document.createElement("p");
    text.textContent = caption || "";
    sheet.append(img, text);
    document.body.append(sheet);
    const clean = () => { sheet.remove(); removeEventListener("afterprint", clean); };
    addEventListener("afterprint", clean);
    img.onload = () => window.print();
    img.src = canvas.toDataURL("image/png");
  }

  function mount(root, opts) {
    const url = resolve(opts.url || "");
    root.classList.add("qr");
    root.textContent = "";
    if (!url) {
      root.innerHTML = `<p class="note">Este código todavía no tiene destino.</p>`;
      return;
    }

    const external = new URL(url).origin !== location.origin;
    const button = (label, action) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn btn--small btn--quiet";
      b.textContent = label;
      b.onclick = () => action(b);
      return b;
    };
    const tools = document.createElement("div");
    tools.className = "qr__tools";

    let canvas = null;
    try { canvas = toCanvas(url); } catch (e) { console.warn("QR code unavailable:", e); }

    if (canvas) {
      const box = document.createElement("div");
      box.className = "qr__code";
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", "Código QR: " + (opts.caption || url));
      box.append(canvas);
      root.append(box);
      tools.append(
        button("Descargar", () => {
          const a = document.createElement("a");
          a.href = canvas.toDataURL("image/png");
          a.download = (opts.fileName || "codigo-qr") + ".png";
          a.click();
        }),
        button("Imprimir", () => print(canvas, opts.caption))
      );
    } else {
      const p = document.createElement("p");
      p.className = "note";
      p.textContent = "No se pudo dibujar el código, pero el enlace funciona igual.";
      root.append(p);
      tools.append(button("Copiar enlace", async (b) => {
        try { await navigator.clipboard.writeText(url); b.textContent = "Copiado"; }
        catch (e) { b.textContent = url; }
      }));
    }

    if (opts.caption) {
      const p = document.createElement("p");
      p.className = "qr__caption";
      p.textContent = opts.caption;
      root.append(p);
    }
    const link = document.createElement("a");
    link.className = "btn btn--second";
    link.href = url;
    link.textContent = opts.linkLabel || "Abrir enlace";
    if (external) { link.target = "_blank"; link.rel = "noopener"; }
    root.append(link, tools);
  }
  return { mount, resolve, toCanvas };
})();
